import {
  buildStellarAccountId,
  buildWalletKitMetadata,
  networkToStellarChain,
  StellarRpcChains,
} from '../constants';

describe('networkToStellarChain', () => {
  it.each([
    ['mainnet', StellarRpcChains.PUBLIC],
    ['testnet', StellarRpcChains.TESTNET],
    ['futurenet', null],
    ['local', null],
  ] as const)('maps %s to its supported WalletConnect chain', (network, expected) => {
    expect(networkToStellarChain(network)).toBe(expected);
  });
});

describe('buildStellarAccountId', () => {
  it('uses the selected chain identifier and public key', () => {
    expect(buildStellarAccountId(StellarRpcChains.PUBLIC, 'GABC')).toBe(
      'stellar:pubnet:GABC'
    );
    expect(buildStellarAccountId(StellarRpcChains.TESTNET, 'GABC')).toBe(
      'stellar:testnet:GABC'
    );
  });
});

describe('buildWalletKitMetadata', () => {
  it('uses a native redirect scheme', () => {
    const metadata = buildWalletKitMetadata({ name: 'Ancore Wallet Dev' });
    expect(['ancore://', 'ancoredev://']).toContain(metadata.redirect.native);
  });
});
