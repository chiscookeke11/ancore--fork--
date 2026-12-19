import type { SessionProposal } from '../../components/SessionApprovalSheet';
import { buildApprovedSessionNamespaces } from '../approve-session';
import { StellarRpcChains } from '../constants';

const mockProposal: SessionProposal = {
  id: 42,
  params: {
    proposer: {
      metadata: {
        name: 'Test dApp',
        description: 'A test decentralized application',
        url: 'https://testdapp.example.com',
        icons: [],
      },
    },
    requiredNamespaces: {
      stellar: {
        chains: [StellarRpcChains.PUBLIC],
        methods: ['stellar_signXDR', 'stellar_signAndSubmitXDR'],
        events: [],
      },
    },
  },
};

describe('buildApprovedSessionNamespaces', () => {
  it('rejects proposals when chain or account context is unavailable', () => {
    expect(() => buildApprovedSessionNamespaces({ proposal: mockProposal })).toThrow(
      'WalletConnect is unavailable on this network'
    );
    expect(() =>
      buildApprovedSessionNamespaces({
        proposal: mockProposal,
        activeChain: StellarRpcChains.PUBLIC,
      })
    ).toThrow('WalletConnect is unavailable on this network');
  });

  it('includes the active account when chain and account are provided', () => {
    const account = `${StellarRpcChains.PUBLIC}:GABC1234567890`;
    const namespaces = buildApprovedSessionNamespaces({
      proposal: mockProposal,
      activeChain: StellarRpcChains.PUBLIC,
      activeAccount: account,
    });

    expect(namespaces.stellar).toEqual(
      expect.objectContaining({
        accounts: [account],
        chains: [StellarRpcChains.PUBLIC],
        methods: expect.arrayContaining(['stellar_signXDR', 'stellar_signAndSubmitXDR']),
      })
    );
  });
});
