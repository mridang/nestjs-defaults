/**
 * @file Secrets sources that supply configuration values from the environment or AWS Secrets Manager.
 */

/**
 * A source of configuration secrets.
 *
 * Each runtime keeps secrets in a different place — AWS in Secrets Manager,
 * Cloudflare Workers in the environment — so the source is the seam that lets
 * the settings layer load them without knowing which provider is in use.
 */
export interface SecretsSource {
  /**
   * Resolves the secrets as a flat key/value map.
   * @returns The resolved secrets.
   * @example
   * ```ts
   * const secrets = await source.load();
   * ```
   */
  load(): Promise<Record<string, string>>;
}

/**
 * Secrets source for runtimes that inject secrets into the process environment,
 * such as Cloudflare Workers, where binding values are exposed on `process.env`.
 *
 * The configuration layer already reads the environment, so there is nothing to
 * fetch and this resolves to an empty map.
 */
export class EnvSecretsSource implements SecretsSource {
  /**
   * Resolves to an empty map because the configuration layer reads the environment itself.
   * @returns An empty map of secrets.
   * @example
   * ```ts
   * const secrets = await new EnvSecretsSource().load(); // {}
   * ```
   */
  async load(): Promise<Record<string, string>> {
    return {};
  }
}

/**
 * A Secrets Manager response carrying the secret payload.
 */
export interface SecretValue {
  SecretString?: string;
  SecretBinary?: Uint8Array;
}

/** A command the Secrets Manager client can send, carrying the input it was built from. */
export interface SecretsManagerCommand {
  readonly input: { readonly SecretId?: string };
}

/**
 * The subset of `@aws-sdk/client-secrets-manager` this source relies on.
 */
export interface SecretsManagerSdk {
  SecretsManagerClient: new () => {
    send(command: SecretsManagerCommand): Promise<SecretValue>;
  };
  GetSecretValueCommand: new (input: {
    SecretId: string;
  }) => SecretsManagerCommand;
}

/**
 * Loads the AWS Secrets Manager SDK lazily, so the package only requires
 * `@aws-sdk/client-secrets-manager` when this source is actually used.
 * @returns The Secrets Manager SDK.
 * @example
 * ```ts
 * const sdk = await loadSecretsManager();
 * ```
 */
const loadSecretsManager = async (): Promise<SecretsManagerSdk> =>
  import('@aws-sdk/client-secrets-manager');

/**
 * Secrets source that loads a JSON secret bundle from AWS Secrets Manager.
 */
export class AwsSecretsManagerSource implements SecretsSource {
  /**
   * Creates a source that loads one secret bundle from AWS Secrets Manager.
   * @param secretId - The identifier of the secret to load.
   * @param loadSdk - Loader for the AWS SDK; defaults to a lazy dynamic import.
   * @example
   * ```ts
   * const source = new AwsSecretsManagerSource('prod/api');
   * ```
   */
  constructor(
    private readonly secretId: string,
    private readonly loadSdk: () => Promise<SecretsManagerSdk> = loadSecretsManager,
  ) {}

  /**
   * Fetches and parses the secret bundle from AWS Secrets Manager.
   * @returns The secret key/value pairs.
   * @example
   * ```ts
   * const secrets = await new AwsSecretsManagerSource('prod/api').load();
   * ```
   */
  async load(): Promise<Record<string, string>> {
    const { SecretsManagerClient, GetSecretValueCommand } =
      await this.loadSdk();

    const client = new SecretsManagerClient();
    const data = await client.send(
      new GetSecretValueCommand({ SecretId: this.secretId }),
    );

    return AwsSecretsManagerSource.parse(data);
  }

  /**
   * Parses a Secrets Manager response into a key/value map.
   * @param data - The Secrets Manager response.
   * @returns The parsed secret key/value pairs.
   * @throws Error when the response holds neither a string nor binary payload.
   * @example
   * ```ts
   * AwsSecretsManagerSource.parse({ SecretString: '{"A":"1"}' }); // { A: '1' }
   * ```
   */
  static parse(data: SecretValue): Record<string, string> {
    if (data.SecretString) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion -- a secret is JSON written by the owner of the secret and `parse` is public API, so rejecting a value that is not a string would change what it accepts
      return JSON.parse(data.SecretString) as Record<string, string>;
    }
    if (data.SecretBinary) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion -- the binary payload carries the same owner-written JSON as the string payload, and checking its values would change what the public `parse` accepts
      return JSON.parse(
        new TextDecoder('utf-8').decode(data.SecretBinary),
      ) as Record<string, string>;
    }
    throw new Error('Secrets Manager returned no string or binary data');
  }
}
