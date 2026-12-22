/**
 * Feature Flag Registry
 *
 * Central source of truth for all feature flags used in MetaMask Mobile.
 * This registry tracks every remote feature flag with its production default
 * value, so E2E tests run against production-accurate flag configurations
 * unless a test explicitly overrides a specific flag.
 *
 * The global E2E mock (remoteFeatureFlagsHelper.ts) reads from this registry
 * to return production-accurate values when the app fetches flags at runtime.
 *
 * To override a flag in a test, use:
 * - `setupRemoteFeatureFlagsMock(mockServer, { flagName: value })` (mock override)
 * - `createRemoteFeatureFlagsMock({ flagName: value })` (create mock config)
 *
 * @see {@link https://client-config.api.cx.metamask.io/v1/flags?client=mobile&distribution=main&environment=prod}
 */

import type { Json } from '@metamask/utils';

// ============================================================================
// Types
// ============================================================================

/**
 * Lifecycle status of a feature flag.
 */
export enum FeatureFlagStatus {
  /** Flag is actively used in production */
  Active = 'active',
  /** Flag is scheduled for removal */
  Deprecated = 'deprecated',
}

/**
 * Where the feature flag originates.
 */
export enum FeatureFlagType {
  /** Fetched from the client-config API at runtime */
  Remote = 'remote',
}

/**
 * A single entry in the feature flag registry.
 */
export interface FeatureFlagRegistryEntry {
  name: string;
  type: FeatureFlagType;
  inProd: boolean;
  productionDefault: Json;
  status: FeatureFlagStatus;
}

// ============================================================================
// Registry
// ============================================================================

/**
 * The feature flag registry.
 *
 * Each entry maps a flag name to its metadata and production default value.
 * Remote flag values are stored in the exact format returned by the production
 * client-config API, so they can be served directly by the E2E mock server.
 *
 * Production defaults last synced: 2026-12-22
 * Source: https://client-config.api.cx.metamask.io/v1/flags?client=mobile&distribution=main&environment=prod
 */
export const FEATURE_FLAG_REGISTRY: Record<string, FeatureFlagRegistryEntry> = {
  additionalNetworksBlacklist: {
    name: 'additionalNetworksBlacklist',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: ['0x32'],
    status: FeatureFlagStatus.Active,
  },

  aiSocialLeaderboardEnabled: {
    name: 'aiSocialLeaderboardEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.0.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  aiSocialMarketAnalysisEnabled: {
    name: 'aiSocialMarketAnalysisEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '7.70.0',
    },
    status: FeatureFlagStatus.Active,
  },

  aiSocialMarketInsightsPerpsEnabled: {
    name: 'aiSocialMarketInsightsPerpsEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '7.71.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  aiSocialWhatsHappeningEnabled: {
    name: 'aiSocialWhatsHappeningEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '7.78.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  assetsAccountApiBalances: {
    name: 'assetsAccountApiBalances',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      '0x1',
      '0xe708',
      '0x2105',
      '0x89',
      '0xa4b1',
      '0xa',
      '0x38',
    ],
    status: FeatureFlagStatus.Active,
  },

  assetsAccountApiV4MinimumVersion: {
    name: 'assetsAccountApiV4MinimumVersion',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: false,
    },
    status: FeatureFlagStatus.Active,
  },

  assetsDefiPositionsEnabled: {
    name: 'assetsDefiPositionsEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  assetsEnableNotificationsByDefault: {
    name: 'assetsEnableNotificationsByDefault',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  assetsNotificationsEnabled: {
    name: 'assetsNotificationsEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  assetsUnifyState: {
    name: 'assetsUnifyState',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '7.60.0': {
          enabled: false,
          featureVersion: null,
          minimumVersion: null,
        },
        '8.3.0': {
          enabled: true,
          featureVersion: '1',
          minimumVersion: '8.3.0',
          deprecatedControllers: ['AccountTrackerController'],
        },
        '8.5.0': {
          deprecatedControllers: [
            'AccountTrackerController',
            'TokensController',
          ],
          enabled: true,
          featureVersion: '1',
          minimumVersion: '8.3.0',
        },
        '8.6.0': {
          enabled: true,
          featureVersion: '1',
          minimumVersion: '8.3.0',
          tracesEnabled: false,
          useUnlockCleanup: true,
          deprecatedControllers: [
            'AccountTrackerController',
            'TokensController',
          ],
        },
        '8.7.0': {
          tracesEnabled: false,
          useUnlockCleanup: true,
          deprecatedControllers: [
            'AccountTrackerController',
            'TokensController',
            'CurrencyRateController',
            'TokenBalancesController',
            'TokenRatesController',
            'TokenDetectionController',
            'MultichainAssetsController',
            'MultichainAssetsRatesController',
            'MultichainBalancesController',
          ],
          enabled: true,
          featureVersion: '1',
          minimumVersion: '8.3.0',
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  backendWebSocketConnection: {
    name: 'backendWebSocketConnection',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        scope: {
          value: 1,
          type: 'threshold',
        },
        value: true,
        name: 'feature is ON',
      },
      {
        name: 'feature is OFF',
        scope: {
          type: 'threshold',
          value: 0,
        },
        value: false,
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  bitcoinAccounts: {
    name: 'bitcoinAccounts',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '7.59.0',
    },
    status: FeatureFlagStatus.Active,
  },

  bitcoinTestnetsEnabled: {
    name: 'bitcoinTestnetsEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  bridgeConfig: {
    name: 'bridgeConfig',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      maxRefreshCount: 1,
      refreshRate: 3000000,
      support: false,
      chains: {},
    },
    status: FeatureFlagStatus.Active,
  },

  bridgeConfigV2: {
    name: 'bridgeConfigV2',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      bip44DefaultPairs: {
        bip122: {
          other: {},
          standard: {
            'bip122:000000000019d6689c085ae165831e93/slip44:0':
              'eip155:1/slip44:60',
          },
        },
        eip155: {
          standard: {
            'eip155:1/slip44:60':
              'eip155:1/erc20:0xaca92e438df0b2401ff60da7e4337b687a2435da',
          },
          other: {},
        },
        solana: {
          other: {},
          standard: {
            'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp/slip44:501':
              'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp/token:EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
          },
        },
        stellar: {
          other: {},
          standard: {
            'stellar:pubnet/slip44:148':
              'stellar:pubnet/asset:USDC-GA5ZSEJYB37JRC5AVCIA5MOP4RHTM335X2KGX3IHOJAPP5RE34K4KZVN',
          },
        },
        tron: {
          other: {},
          standard: {
            'tron:72812642/slip44:195':
              'tron:72812642/token:TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t',
          },
        },
      },
      chains: {
        '1': {
          isUnifiedUIEnabled: true,
          noFeeAssets: [],
          topAssets: [
            '0xaca92e438df0b2401ff60da7e4337b687a2435da',
            '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',
          ],
          batchSellDestStablecoins: [
            'eip155:1/erc20:0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',
            'eip155:1/erc20:0xdac17f958d2ee523a2206206994597c13d831ec7',
          ],
          isActiveDest: true,
          isActiveSrc: true,
          isGaslessSwapEnabled: true,
        },
        '10': {
          isUnifiedUIEnabled: true,
          isActiveDest: true,
          isActiveSrc: true,
        },
        '56': {
          isActiveSrc: true,
          isGaslessSwapEnabled: true,
          isUnifiedUIEnabled: true,
          batchSellDestStablecoins: [
            'eip155:56/erc20:0x55d398326f99059ff775485246999027b3197955',
          ],
          isActiveDest: true,
        },
        '137': {
          batchSellDestStablecoins: [
            'eip155:137/erc20:0x3c499c542cef5e3811e1192ce70d8cc03d5c3359',
          ],
          isActiveDest: true,
          isActiveSrc: true,
          isUnifiedUIEnabled: true,
        },
        '143': {
          isActiveSrc: true,
          isUnifiedUIEnabled: true,
          isActiveDest: true,
        },
        '324': {
          isActiveSrc: true,
          isUnifiedUIEnabled: true,
          isActiveDest: true,
        },
        '1329': {
          isUnifiedUIEnabled: true,
          isActiveDest: true,
          isActiveSrc: true,
        },
        '4663': {
          isActiveDest: true,
          isActiveSrc: true,
          topAssets: [
            '0x5d3a1Ff2b6BAb83b63cd9AD0787074081a52ef34',
            '0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168',
          ],
        },
        '5042': {
          isActiveDest: true,
          isActiveSrc: true,
        },
        '8453': {
          isUnifiedUIEnabled: true,
          batchSellDestStablecoins: [
            'eip155:8453/erc20:0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
          ],
          isActiveDest: true,
          isActiveSrc: true,
        },
        '42161': {
          isActiveSrc: true,
          isUnifiedUIEnabled: true,
          batchSellDestStablecoins: [
            'eip155:42161/erc20:0xaf88d065e77c8cc2239327c5edb3a432268e5831',
          ],
          isActiveDest: true,
        },
        '43114': {
          isUnifiedUIEnabled: true,
          isActiveDest: true,
          isActiveSrc: true,
        },
        '59144': {
          noFeeAssets: [],
          topAssets: [
            '0xaca92e438df0b2401ff60da7e4337b687a2435da',
            '0x176211869ca2b568f2a7d4ee941e073a821ee1ff',
          ],
          batchSellDestStablecoins: [
            'eip155:59144/erc20:0xaca92e438df0b2401ff60da7e4337b687a2435da',
          ],
          isActiveDest: true,
          isActiveSrc: true,
          isUnifiedUIEnabled: true,
        },
        '728126428': {
          isActiveDest: true,
          isActiveSrc: true,
          isUnifiedUIEnabled: true,
        },
        '1151111081099710': {
          isUnifiedUIEnabled: true,
          refreshRate: 10000,
          topAssets: [
            'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
            '6p6xgHyF7AeE6TZkSmFsko444wqoP15icUSqi2jfGiPN',
            'JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN',
            '7vfCXTUXx5WJV5JADk17DUJ4ksgau7utNKj4b963voxsDx8F8k8k3uYw1PDC',
            '3iQL8BFS2vE7mww4ehAqQHAsbmRNCrPxizWAT2Zfyr9y',
            '9zNQRsGLjNKwCUU5Gq5LR8beUCPzQMVMqKAi3SSZh54u',
            'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263',
            'rndrizKT3MK1iimdxRdWabcF7Zg7AR5T4nud4EkHBof',
            '21AErpiB8uSb94oQKRcwuHqyHF93njAxBSbdUrpupump',
            'pumpCmXqMfrsAkQ5r49WcJnRayYRqmXz6ae8H7H9Dfn',
          ],
          isActiveDest: true,
          isActiveSrc: true,
        },
        '20000000000001': {
          isActiveDest: true,
          isActiveSrc: true,
          isUnifiedUIEnabled: true,
        },
        '20000000000002': {
          isActiveSrc: true,
          isActiveDest: true,
        },
      },
      priceImpactThreshold: {
        gasless: 0.2,
        normal: 0.05,
      },
      support: true,
      minimumVersion: '7.46.0',
      sse: {
        minimumVersion: '7.59.0',
        enabled: true,
      },
      chainRanking: [
        {
          name: 'Ethereum',
          chainId: 'eip155:1',
        },
        {
          chainId: 'eip155:56',
          name: 'BNB',
        },
        {
          chainId: 'eip155:4663',
          name: 'Robinhood',
        },
        {
          name: 'BTC',
          chainId: 'bip122:000000000019d6689c085ae165831e93',
        },
        {
          name: 'Solana',
          chainId: 'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp',
        },
        {
          name: 'Tron',
          chainId: 'tron:728126428',
        },
        {
          chainId: 'eip155:8453',
          name: 'Base',
        },
        {
          chainId: 'stellar:pubnet',
          name: 'Stellar',
        },
        {
          name: 'Arbitrum',
          chainId: 'eip155:42161',
        },
        {
          chainId: 'eip155:59144',
          name: 'Linea',
        },
        {
          name: 'Polygon',
          chainId: 'eip155:137',
        },
        {
          name: 'Avalanche',
          chainId: 'eip155:43114',
        },
        {
          name: 'Optimism',
          chainId: 'eip155:10',
        },
        {
          chainId: 'eip155:143',
          name: 'Monad',
        },
        {
          chainId: 'eip155:1329',
          name: 'Sei',
        },
        {
          name: 'MegaETH',
          chainId: 'eip155:4326',
        },
        {
          chainId: 'eip155:999',
          name: 'HyperEVM',
        },
        {
          chainId: 'eip155:5042',
          name: 'Arc',
        },
        {
          chainId: 'eip155:324',
          name: 'zkSync',
        },
      ],
      maxRefreshCount: 5,
      refreshRate: 30000,
      quoteRequestOverrides: {
        perps: {
          noFee: true,
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  cardFeature: {
    name: 'cardFeature',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      chains: {
        'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp': {
          enabled: true,
          tokens: [
            {
              enabled: true,
              name: 'USDC',
              symbol: 'USDC',
              address: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
              decimals: 6,
            },
            {
              address: 'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB',
              decimals: 6,
              enabled: true,
              name: 'USDT',
              symbol: 'USDT',
            },
          ],
        },
        'eip155:143': {
          tokens: [
            {
              symbol: 'USDC',
              address: '0x754704bc059f8c67012fed69bc8a327a5aafb603',
              decimals: 6,
              enabled: true,
              name: 'USD Coin',
            },
            {
              symbol: 'VEDA',
              address: '0x1C8a336051D2024E318A229d01F9F6CF96efD316',
              decimals: 6,
              enabled: true,
              name: 'Money account',
            },
          ],
          enabled: true,
          foxConnectAddresses: {
            us: '0x144c1cE815Bd1Eb71678978fE8641cC4e3fd59e6',
            global: '0x40A695A16C213afEf1c87Fd471Fb73157b948f3f',
          },
        },
        'eip155:59144': {
          foxConnectAddresses: {
            global: '0x9dd23A4a0845f10d65D293776B792af1131c7B30',
            us: '0xA90b298d05C2667dDC64e2A4e17111357c215dD2',
          },
          tokens: [
            {
              enabled: true,
              name: 'USD Coin',
              symbol: 'USDC',
              address: '0x176211869cA2b568f2A7D4EE941E073a821EE1ff',
              decimals: 6,
            },
            {
              name: 'Tether USD',
              symbol: 'USDT',
              address: '0xA219439258ca9da29E9Cc4cE5596924745e12B93',
              decimals: 6,
              enabled: true,
            },
            {
              address: '0xe5D7C2a44FfDDf6b295A15c148167daaAf5Cf34f',
              decimals: 18,
              enabled: true,
              name: 'Wrapped Ether',
              symbol: 'WETH',
            },
            {
              enabled: true,
              name: 'EURe',
              symbol: 'EURe',
              address: '0x3ff47c5Bf409C86533FE1f4907524d304062428D',
              decimals: 18,
            },
            {
              symbol: 'GBPe',
              address: '0x3Bce82cf1A2bc357F956dd494713Fe11DC54780f',
              decimals: 18,
              enabled: true,
              name: 'GBPe',
            },
            {
              decimals: 6,
              enabled: false,
              name: 'Aave USDC',
              symbol: 'aUSDC',
              address: '0x374D7860c4f2f604De0191298dD393703Cce84f3',
            },
            {
              decimals: 6,
              enabled: true,
              name: 'MetaMask USD',
              symbol: 'mUSD',
              address: '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
            },
            {
              address: '0x61B19879F4033c2b5682a969cccC9141e022823c',
              decimals: 6,
              enabled: false,
              name: 'Aave Linea mUSD',
              symbol: 'amUSD',
            },
          ],
          balanceScannerAddress: '0xed9f04f2da1b42ae558d5e688fe2ef7080931c9a',
          enabled: true,
        },
        'eip155:8453': {
          tokens: [
            {
              name: 'USD Coin',
              symbol: 'USDC',
              address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
              decimals: 6,
              enabled: true,
            },
            {
              enabled: true,
              name: 'Tether USD',
              symbol: 'USDT',
              address: '0xfde4C96c8593536E31F229EA8f37b2ADa2699bb2',
              decimals: 6,
            },
            {
              address: '0x4e65fE4DbA92790696d040ac24Aa414708F5c0AB',
              decimals: 6,
              enabled: false,
              name: 'Aave Base USDC',
              symbol: 'aUSDC',
            },
            {
              decimals: 18,
              enabled: true,
              name: 'Wrapped Ether',
              symbol: 'WETH',
              address: '0x4200000000000000000000000000000000000006',
            },
            {
              enabled: true,
              name: 'EURC',
              symbol: 'EURC',
              address: '0x60a3E35Cc302bFA44Cb288Bc5a4F316Fdb1adb42',
              decimals: 6,
            },
          ],
          enabled: true,
          foxConnectAddresses: {
            global: '0xDaBDaFC43B2BC1c7D10C2BBce950A8CAd4a367F8',
            us: '0xDaBDaFC43B2BC1c7D10C2BBce950A8CAd4a367F8',
          },
        },
      },
      constants: {
        applePayLearnMoreUrl: 'https://metamask.io/card',
        onRampApiUrl: 'https://on-ramp.uat-api.cx.metamask.io',
        accountsApiUrl: 'https://accounts.api.cx.metamask.io',
      },
    },
    status: FeatureFlagStatus.Active,
  },

  cardSupportedCountries: {
    name: 'cardSupportedCountries',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      'US-ID': true,
      'US-TN': true,
      'US-GA': true,
      'US-NH': true,
      SR: true,
      'US-ND': true,
      'CA-MB': true,
      'US-AL': true,
      'US-CO': true,
      ES: true,
      AT: true,
      CR: true,
      'US-TX': true,
      PE: true,
      PR: false,
      'US-OK': true,
      'CA-NB': true,
      GB: true,
      'US-CT': true,
      'US-MO': true,
      'US-NV': true,
      HN: true,
      CL: true,
      AD: true,
      'US-SC': true,
      BE: true,
      GR: true,
      LU: true,
      BG: true,
      CO: true,
      'CA-NU': true,
      IT: true,
      'US-WY': true,
      'US-WV': true,
      'US-RI': true,
      'US-VA': true,
      'US-NM': true,
      SV: true,
      UK: true,
      'US-NC': true,
      'US-FL': true,
      AR: true,
      'US-CA': true,
      'CA-BC': true,
      PA: true,
      IE: true,
      'CA-QC': true,
      'US-OR': true,
      MX: true,
      'CA-NS': true,
      'CA-PE': true,
      'US-ME': true,
      PT: true,
      'US-SD': true,
      'CA-NL': true,
      'US-AZ': true,
      'US-KS': true,
      FR: true,
      LI: true,
      'US-NY': true,
      DE: true,
      'US-MT': true,
      NL: true,
      'US-IL': true,
      SI: true,
      GT: true,
      DO: true,
      'US-IN': true,
      'US-LA': true,
      UY: true,
      HR: true,
      'US-AR': true,
      'US-MS': true,
      'US-WA': true,
      SE: true,
      'CA-YT': true,
      PL: true,
      MT: true,
      DK: true,
      'US-AK': true,
      NO: true,
      'US-VT': true,
      'US-UT': true,
      PY: true,
      BR: true,
      EC: true,
      'US-DC': true,
      'US-NE': true,
      'US-MI': true,
      'CA-AB': true,
      'US-DE': true,
      'US-MA': true,
      'CA-SK': true,
      'CA-NT': true,
      RO: true,
      CY: true,
      FI: true,
      'US-MN': true,
      CH: true,
      'US-PA': true,
      IM: true,
      SK: true,
      'US-KY': true,
      'CA-ON': true,
      GY: true,
      HU: true,
      'US-WI': true,
      'US-IA': true,
      NI: true,
      JE: true,
      'US-NJ': true,
      'US-OH': true,
      GG: true,
      GI: true,
      IS: true,
      'US-MD': true,
      'US-HI': true,
    },
    status: FeatureFlagStatus.Active,
  },

  carouselBanners: {
    name: 'carouselBanners',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  complianceEnabled: {
    name: 'complianceEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '7.74.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  confirmation_redesign: {
    name: 'confirmation_redesign',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      staking_confirmations: true,
      transfer: true,
      approve: true,
      contract_deployment: true,
      contract_interaction: true,
      signatures: true,
    },
    status: FeatureFlagStatus.Active,
  },

  confirmations_eip_7702: {
    name: 'confirmations_eip_7702',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      name: 'main',
      supportedChains: [
        '0x1',
        '0x1012',
        '0x1079',
        '0x1237',
        '0x1388',
        '0x13882',
        '0x138b',
        '0x138c5',
        '0x138de',
        '0x13b2',
        '0x13fb',
        '0x14a34',
        '0x152',
        '0x18c6',
        '0x19',
        '0x2105',
        '0x279f',
        '0x27d8',
        '0x38',
        '0x3909',
        '0x483',
        '0x4cef52',
        '0x515',
        '0x530',
        '0x531',
        '0x61',
        '0x64',
        '0x66eee',
        '0x82',
        '0x88bb0',
        '0x89',
        '0x8f',
        '0x92',
        '0xa',
        '0xa4b1',
        '0xa4ba',
        '0xa4ec',
        '0xa5bf',
        '0xaa044c',
        '0xaa36a7',
        '0xaa37dc',
        '0xb405d',
        '0xb67d2',
        '0xe708',
      ],
      contracts: {
        '0x279f': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Monad Testnet',
            signature:
              '0x85ec60e9dbac6404b66803b5abace8517ce1325bb6391b7d1ff8ec4433bbe62f4363031873a11ed79364290e196a47830fc36346a9aaf2e44518c1101496983c1b',
          },
        ],
        '0xaa36a7': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Sepolia - Official',
            signature:
              '0x1aba1c0dafadab6663efdd6086764a9b9fa5ab5c002e88ebae85edea162fbc425c398b2b93afdc036503f12361c05a7ff0b409ee523d5277e0b4d0a840679e591c',
          },
          {
            address: '0xCd8D6C5554e209Fbb0deC797C6293cf7eAE13454',
            name: 'Sepolia - Testing',
            signature:
              '0x016cf109489c415ba28e695eb3cb06ac46689c5c49e2aba101d7ec2f68c890282563b324f5c8df5e0536994451825aa235438b7346e8c18b4e64161d990781891c',
          },
        ],
        '0xe708': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Linea',
            signature:
              '0x8bad472a54f1be8adbcce8badc512045a467d64aa2affce55eb6ecb9b6eda8a142eee478bc99a81580ff52d5daea857eb9e482e457b1e121c0574191e01ec9f21c',
          },
        ],
        '0x8f': [
          {
            name: 'Monad',
            signature:
              '0x12d31e58c92cdc29dac8af0405883b3b0ee44156d7fdf5c3c2ffa4138f2461cc20e7f8625431dbd24bb784407d1a1d9bdb75b191a6cf127eac68b67d13bd11e41c',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
          },
        ],
        '0xaa37dc': [
          {
            signature:
              '0xa60cab833af6a8aa2dcc80d5e12d9e1566edb6cdf51c38e7cf43d441dac561007f05643e73e6b00107e18dbf15de98aae14192306276e92d654f62bd7c3023241c',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Optimism Sepolia',
          },
        ],
        '0x152': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Cronos Testnet',
            signature:
              '0x8fec0190a311f6ba5dc9df8d76fef3673e6c4081c087f779bca7e3247bb40a5070d393d29c6b268deb3fa231a138b7914b25395cd6dec0fdf4b2b7701975e78b1c',
          },
        ],
        '0x64': [
          {
            signature:
              '0xd0cfc2959c866e5218faf675f852e0c7021a454064e509d40256c5bec395e300381c19dcbec2e921b2f6d7d9a925a39dee8ea2e8dd8f595633b8dc333d91f1af1b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Gnosis',
          },
        ],
        '0x19': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Cronos',
            signature:
              '0xa1856ef8c948b0a5204da687d53231848de2a585def9faac05c23c47412615dc476db943010164356b1d2ca8a8a66a8b0ae2d30c11b6b2aaf1cca116f0a333761c',
          },
        ],
        '0x530': [
          {
            name: 'Sei Testnet',
            signature:
              '0x91135fcd7bfb9e2456c227ff12905128c3854db36775278d47b96c3c669f730c4063e3a62d94884617769bbad2868f35d725cb3b611d9bd1231bceb5967724711c',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
          },
        ],
        '0xb405d': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Katana Bokuto',
            signature:
              '0x9b978802508b217c324d6460da78c71228d80ed23dc17fff6c6291611e86357632086f8899e7494edf64156abd1c3e6c7064337ba0aa5f60d0520f30a42829ab1b',
          },
        ],
        '0x38': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'BNB',
            signature:
              '0x28ae371904b3ba71344e426c8de0e2cee0b8529a9510c059b412671655881ad646b8cf544342a5f8e0753eda83221e14e3c9dae5435417401f5fee8ee1d63dce1b',
          },
        ],
        '0x531': [
          {
            signature:
              '0xde089fc9af662bc4b0f873e4dc79760f6c3539f6f1cf32d9bc46baccf86ebae070a9062436f29ee86d04cc55699b27579f657922a2292ec2f1c5170d587917401b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Sei Mainnet',
          },
        ],
        '0x14a34': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Base Sepolia',
            signature:
              '0xaed94ac035e745629423c547200eb2411fd7194d832a6b4cf459d3e3d34a6b62124e88640a0bf623146bdef63b0ce1c8797bd2a6c8357fab86c8be466744f55d1c',
          },
        ],
        '0x1': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Mainnet',
            signature:
              '0xffb37facfedf12f1e98b56203de1c855391b791a20ee361234c546f4b50eb11853283cfc311419049f0325ad0a806ec232cc519073e3b5d4ad59ff331964d2e71b',
          },
        ],
        '0x88bb0': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Hoodi Testnet',
            signature:
              '0x23de8eb645a65b08721e5d2194063acead5f5f818474b7884ae767c7aaf9bb9b22233ab92684bc41087f8509e945d96083124ae1919a9357f2ae65267df4f0e21b',
          },
        ],
        '0x515': [
          {
            signature:
              '0x64487330691a05700a2321ee1db4092adce9590e7aded6e489df024838ecec734c935d182f74883818cb7659d5c784163573afdf8221252fa68d960cbe1c312f1b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Unichain Sepolia',
          },
        ],
        '0x18c6': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'MegaEth Testnet',
            signature:
              '0x6743135a8dfc8f58133d827b4997bc5316c8eb92883d2704a30b1d8a7bf494ce226b523e5f85a681eb5de8349c9564e62d389876d0e5fe5cc06fb9412d9d1cb61b',
          },
        ],
        '0x2105': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Base',
            signature:
              '0xbdddd2e925cf2cc7e148d3c11b02c917995fba8f3a3dc0b73c0059d029feca88014e723b8a32b2310a60c5b1cc17dfb3ae180b5a39f1d3264f985314b9168e0a1c',
          },
        ],
        '0x13b2': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Arc',
            signature:
              '0xde6523202f8d3a6959af88a8fb316f8ab8cb283d0794eba79256ee83eecceca07b1ed3295cff0004aaea2006f4aec6cb710b94d7e009a825c55c28d75e3236331b',
          },
        ],
        '0x89': [
          {
            signature:
              '0x302aa2d59940e88f35d2fa140fe6a1e9dc682218a444a7fb2d88f007fbe7792b2b8d615f5ae1e4f184533a02c47d8ac0f6ba3f591679295dff93c65095c0f03d1b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Polygon',
          },
        ],
        '0xb67d2': [
          {
            name: 'Katana',
            signature:
              '0xb7fac9fa1549fe373b2d8ea57a7347625d13afd3ff9a5114442816ba3f94ee667f07444a0c599550be6b9744f61ec52a4c3f624dbe2868beee021da292aa79d91b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
          },
        ],
        '0x27d8': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Chiado',
            signature:
              '0x0ff531d6afcc191c3b3bdffc1596d9ce8d1d52fa500ea2097c0823820a66f97963b88b646d4d4edbc0f781127d7985b87132d89c62c3cb4ad42848ce289645fa1b',
          },
        ],
        '0xa4ba': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Arbitrum Nova',
            signature:
              '0x818898e7f90f2f1f47dc7bec74dd683dfcc11efc7025d81f57644d366a3d9e442edb789731045ccb5ba89ee0d84bb517194bb9a097b152922bbd39ffd022ff421c',
          },
        ],
        '0x82': [
          {
            name: 'Unichain Mainnet',
            signature:
              '0x54c423b1af4abbd1fb226e260dddba757acbcd8881e6b55b842c6b839874fa3f0e2f77685389ad5c28e096f12ef22557cebf6a77f6064baa071453a445a4c7d51c',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
          },
        ],
        '0xa': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Optimism',
            signature:
              '0x60e12ffc04e098bd26a897ed2a974e4e255fc6db3b052fe3a2647372bfbac76f096bf5236510ddc217e12b802e08617cc27292d69ca51b0467ba91c6df74cd7b1c',
          },
        ],
        '0x3909': [
          {
            signature:
              '0xc092cc0bcf804f95eb659d281c00586bc72018a242d66fefacdc33a990faf99478c368612277cbbf72aee4a10b7ace6d8666f2c8c4fece9daada40cb360190631b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Sonic Testnet',
          },
        ],
        '0x1237': [
          {
            signature:
              '0x58bad06882c339b16db39cb62d2f7f57675c7c8dbe31d635e93141356aaaaff6496d04614ddf842c16c225bee6f6eb02eb10aec9daced3e47e11ff9a86c479f51c',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Robinhood Chain',
          },
        ],
        '0x138de': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Berachain',
            signature:
              '0x2c2037ddedcdfb9b7d8ea7c546259eef371a86b0e3610192eb15ece0114c59d86134791cd9e9df4208bbbdc83776d80b30b1fea6bf1a05bb072575217492497a1b',
          },
        ],
        '0xa4ec': [
          {
            signature:
              '0x1421ea4d014170a4fc5d0559f267974f4aa095a6e6047b107eff1807afa425774775f796a52a90b767810eade3b5919087bb361651a7b8f4f9679f1f46adb60e1b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Celo Mainnet',
          },
        ],
        '0x13fb': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Citrea Testnet',
            signature:
              '0xf9e4aa35fc098468212352c2b9662022f9565bd713ca66e634c804f9820b5e0c266d710afba58aed00e5b7e24134dd9b52e2e331076de745137531a6d245a7521b',
          },
        ],
        '0x483': [
          {
            signature:
              '0x0bb2e5471222492f516a6f1d92fd2b592645bf4124db1b53a6e1b2c505da9c3877fbbdc03642dc8be4ffdfb84a880662dde7b9be394114271b7dd1c217dca9ed1b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Intuition Mainnet',
          },
        ],
        '0x92': [
          {
            signature:
              '0x9f2a94332f2b71bff8a772053f47dbb65e26e5286341be0a3c55270d5549351f1dddb7566be0619b0150d42d540b0847cb0acbd0ab118ff608a40a18400834711b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Sonic Mainnet',
          },
        ],
        '0x66eee': [
          {
            signature:
              '0x6fdb53ecf8f575b85ff9895277b1f8e11349970fbb42225fe41587a072bbcef43e8d54303c4e1aa38d44cae9ba2c8bf825e9e138176d6b09a729cd82a14356cf1b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Arbitrum Sepolia',
          },
        ],
        '0x138c5': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Berachain Testnet',
            signature:
              '0x66940bcb2c4b95ec2c1c1024fee1e3a8e51c8f072a52a9f0252a793604c8a6ba58ac3153d4dd041873d33eec349450c4a9acd51ddaed117bee448ed7a388208c1b',
          },
        ],
        '0x1079': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Tempo',
            signature:
              '0x810496170fb570d0d976c58273ad4a423252bac1f2e10c8a63adbbbfc4e79d2c5d894bae20c28e90a577338e68506138ac6dea142a1e80a31c0c2dd2999efa651b',
          },
        ],
        '0x1388': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Mantle',
            signature:
              '0x4c61526fecf5131c325291c7ba80ec8374fe0913cbb0f833156bb20a55e49fad67712115cb7a0a08581f6667427f631051e612cb9692c452aa50945c3ece02e01c',
          },
        ],
        '0x1012': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Citrea',
            signature:
              '0x6818c8c50d25e23dd3810758f3fc45d41c5444bec8fe0983660387414fab00366f6d8a0462b2e8985c16cdff5898d6bf9787e255b1a668d083728b448a5c3f641c',
          },
        ],
        '0xa5bf': [
          {
            name: 'Tempo Testnet',
            signature:
              '0x2413338e5c47c56853195d1870988d721ec502c78e54fe5b98468a401538b942237a2769461ffbfa8269936bf309243d5b0d69f7114938653469c4d8225715ee1c',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
          },
        ],
        '0xaa044c': [
          {
            name: 'Celo Sepolia',
            signature:
              '0x1590458cdfa10225e4fe734ed44deec95ac1887c877e63deb5ad35b41025c9ef2f33666cdd2c189b1999a78072ab9f8f122d93a52eaf12687fb2ff5b74d8de9f1c',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
          },
        ],
        '0x138b': [
          {
            signature:
              '0x79f782a65005a4e4a2e565ae98c47f91321f633f80e234310157b58162bfc3aa5f36256df5c2ca53be0e351c566f851c55c6e5c7dc6427cbaf3ce59a50e302671b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Mantle Sepolia',
          },
        ],
        '0x4cef52': [
          {
            name: 'Arc Testnet',
            signature:
              '0xc5cc9c91348b13e1085482abc9a2b90cc8183ed43324bec3e875690012887c7842c51f6c35f052c9183a5773108047c8c70bc2e2dfe280551e223854d1dc30a81b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
          },
        ],
        '0x13882': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Polygon Amoy Testnet',
            signature:
              '0x472bb78ebb6686ddf0bb2e75265e1f4266cd050f8b498e88f97e9380afd8bfbd169c4d3221ec8845cb81ba7e9ddb7de9b819a15617803e20aee2aaa07664b6c81b',
          },
        ],
        '0xa4b1': [
          {
            signature:
              '0xc3be82057efec197d92b0cbb7cef9d50dba0345646524687a3ae7235a8fcb1706ba79f197d45fcf4c6cfb5808ef70258c5f6bb29b7e3553a4b9660692eb5e81d1b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Arbitrum One',
          },
        ],
        '0x61': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'BNB Testnet',
            signature:
              '0x80aaf42c70b0b9efdf26e38ced69fce70f6b4f5496e7e59888819c14fb16290301ad049299d99e3650fa1a616a87bb80eb52ae9f02ddd8b53dd6b983275d0eb61b',
          },
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  confirmations_gas_buffer: {
    name: 'confirmations_gas_buffer',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      included: 1.5,
      perChainConfig: {
        '0x18c7': {
          name: 'megaeth',
          base: 1.3,
        },
        '0x2105': {
          eip7702: 1.3,
          name: 'base',
        },
        '0x38': {
          name: 'bnb',
          eip7702: 1.3,
        },
        '0xa': {
          eip7702: 1.3,
          name: 'optimism',
        },
        '0xa4b1': {
          name: 'arbitrum',
          base: 1.2,
        },
        '0x1237': {
          base: 1.5,
          name: 'robinhood',
        },
        '0x18c6': {
          name: 'megaeth',
          base: 1.3,
        },
      },
      default: 1,
    },
    status: FeatureFlagStatus.Active,
  },

  confirmations_gas_fee_tokens: {
    name: 'confirmations_gas_fee_tokens',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      gasFeeTokens: {
        '0xa4b1': {
          tokens: [
            {
              address: '0x912CE59144191C1204E64559FE8253a0e49E6548',
              name: 'ARB',
            },
            {
              address: '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9',
              name: 'USDT',
            },
            {
              address: '0xaf88d065e77c8cC2239327C5EDb3A432268e5831',
              name: 'USDC',
            },
            {
              address: '0xFF970A61A04b1cA14834A43f5dE4533eBDDB5CC8',
              name: 'USDC.e',
            },
            {
              address: '0xDA10009cBd5D07dd0CeCc66161FC93D7c9000da1',
              name: 'DAI',
            },
            {
              address: '0x82aF49447D8a07e3bd95BD0d56f35241523fBab1',
              name: 'WETH',
            },
            {
              address: '0x2f2a2543B76A4166549F7aaB2e75Bef0aefC5B0f',
              name: 'WBTC',
            },
            {
              address: '0x5d3a1Ff2b6BAb83b63cd9AD0787074081a52ef34',
              name: 'USDe',
            },
            {
              name: 'USDS',
              address: '0x6491c05A82219b8D1479057361ff1654749b876b',
            },
            {
              address: '0xdDb46999F8891663a8F2828d25298f70416d7610',
              name: 'sUSDS',
            },
            {
              address: '0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf',
              name: 'cbBTC',
            },
            {
              address: '0x35751007a407ca6FEFfE80b3cB397736D2cf4dbe',
              name: 'weETH',
            },
            {
              address: '0xFEa7a6a0B346362BF88A9e4A88416B77a57D6c2A',
              name: 'MIM',
            },
          ],
          name: 'Arbitrum Mainnet',
        },
        '0xe708': {
          name: 'Linea Mainnet',
          tokens: [
            {
              address: '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
              name: 'mUSD',
            },
            {
              address: '0xA219439258ca9da29E9Cc4cE5596924745e12B93',
              name: 'USDT',
            },
            {
              address: '0x176211869cA2b568f2A7D4EE941E073a821EE1ff',
              name: 'USDC',
            },
            {
              name: 'DAI',
              address: '0x4AF15ec2A0BD43Db75dd04E62FAA3B8EF36b00d5',
            },
            {
              address: '0xe5D7C2a44FfDDf6b295A15c148167daaAf5Cf34f',
              name: 'WETH',
            },
            {
              address: '0x3aAB2285ddcDdaD8edf438C1bAB47e1a9D05a9b4',
              name: 'wBTC',
            },
            {
              address: '0xB5beDd42000b71FddE22D3eE8a79Bd49A568fC8F',
              name: 'wstETH',
            },
          ],
        },
        '0x1': {
          name: 'Ethereum Mainnet',
          tokens: [
            {
              name: 'mUSD',
              address: '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
            },
            {
              address: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
              name: 'USDT',
            },
            {
              address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
              name: 'USDC',
            },
            {
              address: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
              name: 'DAI',
            },
            {
              name: 'wETH',
              address: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
            },
            {
              address: '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599',
              name: 'wBTC',
            },
            {
              name: 'wstETH',
              address: '0x7f39C581F595B53c5cb19bD0b3f8dA6c935E2Ca0',
            },
            {
              address: '0xD31a59c85aE9D8edEFeC411D448f90841571b89c',
              name: 'wSOL',
            },
            {
              address: '0xa3931d71877C0E7a3148CB7Eb4463524FEc27fbD',
              name: 'sUSDS',
            },
            {
              address: '0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf',
              name: 'cbBTC',
            },
            {
              address: '0xae78736Cd615f374D3085123A210448E74Fc6393',
              name: 'rETH',
            },
            {
              address: '0xCd5fE23C85820F7B72D0926FC9b05b43E359b7ee',
              name: 'weETH',
            },
          ],
        },
        '0x2105': {
          tokens: [
            {
              address: '0x2Ae3F1Ec7F1F5012CFEab0185bfc7aa3cf0DEc22',
              name: 'cbETH',
            },
            {
              address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
              name: 'USDC',
            },
            {
              name: 'USDT',
              address: '0xfde4C96c8593536E31F229EA8f37b2ADa2699bb2',
            },
            {
              address: '0x820C137fa70C8691f0e44Dc420a5e53c168921Dc',
              name: 'USDS',
            },
            {
              name: 'DAI',
              address: '0x50c5725949A6F0c72E6C4a641F24049A917DB0Cb',
            },
            {
              address: '0xc1CBa3fCea344f92D9239c08C0568f6F2F0ee452',
              name: 'wstETH',
            },
            {
              address: '0x4200000000000000000000000000000000000006',
              name: 'wETH',
            },
            {
              address: '0x04C0599Ae5A44757c0af6F9eC3b93da8976c150A',
              name: 'weETH.base',
            },
            {
              address: '0x0555E30da8f98308EdB960aa94C0Db47230d2B9c',
              name: 'wBTC',
            },
            {
              address: '0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf',
              name: 'cbBTC',
            },
            {
              address: '0xB6fe221Fe9EeF5aBa221c348bA20A1Bf5e73624c',
              name: 'rETH',
            },
          ],
          name: 'Base Mainnet',
        },
        '0x38': {
          name: 'BNB Smart Chain',
          tokens: [
            {
              address: '0x1AF3F329e8BE154074D8769D1FFa4eE058B1DBc3',
              name: 'DAI',
            },
            {
              address: '0x0555E30da8f98308EdB960aa94C0Db47230d2B9c',
              name: 'wBTC',
            },
            {
              address: '0x55d398326f99059fF775485246999027B3197955',
              name: 'USDT',
            },
            {
              address: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
              name: 'USDC',
            },
            {
              address: '0x8965349fb649A33a30cbFDa057D8eC2C48AbE2A2',
              name: 'anyUSDC',
            },
            {
              address: '0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c',
              name: 'wBNB',
            },
            {
              address: '0x2170Ed0880ac9A755fd29B2688956BD959F933F8',
              name: 'ETH',
            },
          ],
        },
        '0x89': {
          name: 'Polygon Mainnet',
          tokens: [
            {
              address: '0xc2132D05D31c914a87C6611C10748AEb04B58e8F',
              name: 'USDT0',
            },
            {
              address: '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359',
              name: 'USDC',
            },
            {
              address: '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174',
              name: 'USDC.e',
            },
            {
              name: 'DAI',
              address: '0x8f3Cf7ad23Cd3CaDbD9735AFf958023239c6A063',
            },
            {
              name: 'WETH',
              address: '0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619',
            },
            {
              address: '0xd93f7E271cB87c23AaA73edC008A79646d1F9912',
              name: 'wSOL',
            },
            {
              address: '0x1BFD67037B42Cf73acF2047067bd4F2C47D9BfD6',
              name: 'wBTC',
            },
            {
              name: 'rETH',
              address: '0x0266F4F08D82372CF0FcbCCc0Ff74309089c74d1',
            },
          ],
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  confirmations_incoming_transactions: {
    name: 'confirmations_incoming_transactions',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      useBackendWebSocketService: true,
    },
    status: FeatureFlagStatus.Active,
  },

  confirmations_pay: {
    name: 'confirmations_pay',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      bufferStep: 0.015,
      payStrategies: {
        across: {
          apiBase: 'https://intents.api.cx.metamask.io/across',
          enabled: false,
          fallbackGas: {
            estimate: 900001,
            max: 1500001,
          },
        },
        relay: {
          pollingTimeout: 180000,
          enabled: true,
          gaslessEnabled: true,
          originGasOverhead: '250000',
        },
      },
      relayExecuteUrl: 'https://intents.api.cx.metamask.io/relay/execute',
      allowedPredictWithdrawTokens: {
        '0x38': [
          '0x0000000000000000000000000000000000000000',
          '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
        ],
        '0x89': [
          '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174',
          '0x0000000000000000000000000000000000000000',
          '0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619',
        ],
        '0x1': [
          '0x0000000000000000000000000000000000000000',
          '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
        ],
      },
      gasBuffer: {
        perChainConfig: {
          '0x89': {
            buffer: 1.1,
          },
        },
      },
      slippageTokens: {
        '0x38': {
          '0x0555E30da8f98308EdB960aa94C0Db47230d2B9c': 0.005,
          '0x2170Ed0880ac9A755fd29B2688956BD959F933F8': 0.005,
          '0x55d398326f99059fF775485246999027B3197955': 0.005,
          '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d': 0.005,
          '0x0000000000000000000000000000000000000000': 0.005,
        },
        '0x89': {
          '0xc2132D05D31c914a87C6611C10748AEb04B58e8F': 0.005,
          '0x0000000000000000000000000000000000001010': 0.005,
          '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174': 0.005,
          '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359': 0.005,
          '0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619': 0.005,
        },
        '0xa4b1': {
          '0x0000000000000000000000000000000000000000': 0.005,
          '0x82aF49447D8a07e3bd95BD0d56f35241523fBab1': 0.005,
          '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9': 0.005,
          '0xaf88d065e77c8cC2239327C5EDb3A432268e5831': 0.005,
        },
        '0xe708': {
          '0xA219439258ca9da29E9Cc4cE5596924745e12B93': 0.005,
          '0xacA92E438df0B2401fF60dA7E4337B687a2435DA': 0.005,
          '0xe5D7C2a44FfDDf6b295A15c148167daaAf5Cf34f': 0.005,
          '0x0000000000000000000000000000000000000000': 0.005,
          '0x176211869cA2b568f2A7D4EE941E073a821EE1ff': 0.005,
        },
        '0x1': {
          '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599': 0.005,
          '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48': 0.005,
          '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2': 0.005,
          '0xacA92E438df0B2401fF60dA7E4337B687a2435DA': 0.005,
          '0xdAC17F958D2ee523a2206206994597C13D831ec7': 0.005,
          '0x0000000000000000000000000000000000000000': 0.005,
        },
        '0x2105': {
          '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913': 0.005,
          '0xfde4C96c8593536E31F229EA8f37b2ADa2699bb2': 0.005,
          '0x0000000000000000000000000000000000000000': 0.005,
          '0x4200000000000000000000000000000000000006': 0.005,
        },
      },
      perpsWithdrawAnyToken: false,
      predictWithdrawAnyToken: true,
      attemptsMax: 4,
      slippage: 0.02,
      relayQuoteUrl: 'https://intents.api.cx.metamask.io/relay/quote',
      strategyOrder: ['relay'],
      stxDisabled: false,
      bufferSubsequent: 0.05,
      relayDisabledGasStationChains: [],
      relayFallbackGas: {
        estimate: '900001',
        max: '1500001',
      },
      bufferInitial: 0.015,
    },
    status: FeatureFlagStatus.Active,
  },

  confirmations_pay_post_quote: {
    name: 'confirmations_pay_post_quote',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '7.70.0': {
          default: {
            enabled: true,
            tokens: {},
          },
          overrides: {
            predictWithdraw: {
              tokens: {
                '0x2105': [
                  '0x0000000000000000000000000000000000000000',
                  '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                ],
                '0x38': [
                  '0x0000000000000000000000000000000000000000',
                  '0x55d398326f99059fF775485246999027B3197955',
                  '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
                ],
                '0x89': ['0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174'],
                '0xa4b1': ['0xaf88d065e77c8cC2239327C5EDb3A432268e5831'],
                '0xe708': ['0xacA92E438df0B2401fF60dA7E4337B687a2435DA'],
                '0x1': [
                  '0x0000000000000000000000000000000000000000',
                  '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
                  '0xdAC17F958D2ee523a2206206994597C13D831ec7',
                  '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
                  '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599',
                ],
              },
              enabled: true,
            },
            perpsWithdraw: {
              enabled: false,
            },
          },
        },
        '7.74.0': {
          default: {
            enabled: true,
            tokens: {},
          },
          overrides: {
            perpsWithdraw: {
              tokens: {
                '0xa4b1': [
                  '0x0000000000000000000000000000000000000000',
                  '0xaf88d065e77c8cC2239327C5EDb3A432268e5831',
                  '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9',
                ],
                '0xe708': [
                  '0x0000000000000000000000000000000000000000',
                  '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
                ],
                '0x1': [
                  '0x0000000000000000000000000000000000000000',
                  '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
                  '0xdAC17F958D2ee523a2206206994597C13D831ec7',
                  '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
                  '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599',
                ],
                '0x2105': [
                  '0x0000000000000000000000000000000000000000',
                  '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                ],
                '0x38': [
                  '0x0000000000000000000000000000000000000000',
                  '0x55d398326f99059fF775485246999027B3197955',
                  '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
                ],
                '0x89': [
                  '0x0000000000000000000000000000000000001010',
                  '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359',
                  '0xc2132d05d31c914a87c6611c10748aeb04b58e8f',
                ],
              },
              enabled: true,
            },
            predictWithdraw: {
              enabled: true,
              tokens: {
                '0x1': [
                  '0x0000000000000000000000000000000000000000',
                  '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
                  '0xdAC17F958D2ee523a2206206994597C13D831ec7',
                  '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
                  '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599',
                ],
                '0x2105': [
                  '0x0000000000000000000000000000000000000000',
                  '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                ],
                '0x38': [
                  '0x0000000000000000000000000000000000000000',
                  '0x55d398326f99059fF775485246999027B3197955',
                  '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
                ],
                '0x89': ['0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174'],
                '0xa4b1': ['0xaf88d065e77c8cC2239327C5EDb3A432268e5831'],
                '0xe708': ['0xacA92E438df0B2401fF60dA7E4337B687a2435DA'],
              },
            },
          },
        },
        '7.78.0': {
          overrides: {
            perpsWithdraw: {
              hyperliquidActivationFee: {
                enabled: true,
              },
              tokens: {
                '0x1': [
                  '0x0000000000000000000000000000000000000000',
                  '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
                  '0xdAC17F958D2ee523a2206206994597C13D831ec7',
                  '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
                  '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599',
                ],
                '0x2105': [
                  '0x0000000000000000000000000000000000000000',
                  '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                ],
                '0x38': [
                  '0x0000000000000000000000000000000000000000',
                  '0x55d398326f99059fF775485246999027B3197955',
                  '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
                ],
                '0x89': [
                  '0x0000000000000000000000000000000000001010',
                  '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359',
                  '0xc2132d05d31c914a87c6611c10748aeb04b58e8f',
                ],
                '0xa4b1': [
                  '0x0000000000000000000000000000000000000000',
                  '0xaf88d065e77c8cC2239327C5EDb3A432268e5831',
                  '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9',
                ],
                '0xe708': [
                  '0x0000000000000000000000000000000000000000',
                  '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
                ],
              },
              enabled: true,
            },
            predictWithdraw: {
              tokens: {
                '0xa4b1': ['0xaf88d065e77c8cC2239327C5EDb3A432268e5831'],
                '0xe708': ['0xacA92E438df0B2401fF60dA7E4337B687a2435DA'],
                '0x1': [
                  '0x0000000000000000000000000000000000000000',
                  '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
                  '0xdAC17F958D2ee523a2206206994597C13D831ec7',
                  '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
                  '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599',
                ],
                '0x2105': [
                  '0x0000000000000000000000000000000000000000',
                  '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                ],
                '0x38': [
                  '0x0000000000000000000000000000000000000000',
                  '0x55d398326f99059fF775485246999027B3197955',
                  '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
                ],
                '0x89': [
                  '0x0000000000000000000000000000000000001010',
                  '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359',
                  '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174',
                  '0xc2132d05d31c914a87c6611c10748aeb04b58e8f',
                  '0xC011a7E12a19f7B1f670d46F03B03f3342E82DFB',
                ],
              },
              enabled: true,
            },
          },
          default: {
            enabled: true,
            tokens: {},
          },
        },
        '8.0.0': {
          default: {
            hyperliquidActivationFee: {
              enabled: true,
            },
            tokens: {
              '0x1': [
                '0x0000000000000000000000000000000000000000',
                '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
                '0xdAC17F958D2ee523a2206206994597C13D831ec7',
                '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
                '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599',
                '0x6B175474E89094C44Da98b954EedeAC495271d0F',
              ],
              '0x1237': [
                '0x0000000000000000000000000000000000000000',
                '0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168',
              ],
              '0x2105': [
                '0x0000000000000000000000000000000000000000',
                '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                '0xfde4C96c8593536E31F229EA8f37b2ADa2699bb2',
              ],
              '0x38': [
                '0x0000000000000000000000000000000000000000',
                '0x55d398326f99059fF775485246999027B3197955',
                '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
              ],
              '0x89': [
                '0x0000000000000000000000000000000000001010',
                '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359',
                '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174',
                '0xc2132d05d31c914a87c6611c10748aeb04b58e8f',
                '0xC011a7E12a19f7B1f670d46F03B03f3342E82DFB',
              ],
              '0x8f': [
                '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
                '0x754704Bc059F8C67012fEd69BC8A327a5aafb603',
              ],
              '0xa4b1': [
                '0x0000000000000000000000000000000000000000',
                '0xaf88d065e77c8cC2239327C5EDb3A432268e5831',
                '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9',
                '0x2f2a2543B76A4166549F7aaB2e75Bef0aefC5B0f',
              ],
              '0xe708': [
                '0x0000000000000000000000000000000000000000',
                '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
                '0x176211869cA2b568f2A7D4EE941E073a821EE1ff',
              ],
            },
            enabled: true,
          },
          overrides: {
            perpsWithdraw: {
              enabled: true,
              hyperliquidActivationFee: {
                enabled: true,
              },
            },
            predictWithdraw: {
              enabled: true,
            },
            moneyAccountWithdraw: {
              enabled: true,
            },
          },
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  confirmations_pay_tokens: {
    name: 'confirmations_pay_tokens',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      preferredTokens: {
        overrides: {
          predictDeposit: [
            {
              name: 'ETH',
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0x1',
            },
            {
              name: 'USDC',
              address: '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359',
              chainId: '0x89',
            },
            {
              chainId: '0x89',
              name: 'USDC.e',
              address: '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174',
            },
            {
              address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eb48',
              chainId: '0x1',
              name: 'USDC',
            },
            {
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0x38',
              name: 'BNB',
            },
            {
              name: 'USDT',
              address: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
              chainId: '0x1',
            },
            {
              name: 'POL',
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0x89',
            },
            {
              address: '0x55d398326f99059fF775485246999027B3197955',
              chainId: '0x38',
              name: 'USDT',
            },
            {
              chainId: '0x1',
              name: 'MUSD',
              address: '0xe2fceAc20813592220b8C56999000d08C7844E6c',
            },
            {
              name: 'WETH',
              address: '0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619',
              chainId: '0x89',
            },
          ],
          predictDepositAndOrder: [
            {
              name: 'ETH',
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0x1',
            },
            {
              chainId: '0x89',
              name: 'USDC',
              address: '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359',
            },
            {
              name: 'USDC.e',
              address: '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174',
              chainId: '0x89',
            },
            {
              address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eb48',
              chainId: '0x1',
              name: 'USDC',
            },
            {
              chainId: '0x38',
              name: 'BNB',
              address: '0x0000000000000000000000000000000000000000',
            },
            {
              address: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
              chainId: '0x1',
              name: 'USDT',
            },
            {
              chainId: '0x89',
              name: 'POL',
              address: '0x0000000000000000000000000000000000000000',
            },
            {
              address: '0x55d398326f99059fF775485246999027B3197955',
              chainId: '0x38',
              name: 'USDT',
            },
            {
              name: 'MUSD',
              address: '0xe2fceAc20813592220b8C56999000d08C7844E6c',
              chainId: '0x1',
            },
            {
              name: 'WETH',
              address: '0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619',
              chainId: '0x89',
            },
          ],
          predictWithdraw: [
            {
              chainId: '0x1',
              name: 'mUSD',
              address: '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
            },
          ],
          moneyAccountDeposit: [
            {
              chainId: '0x1',
              name: 'ETH',
              address: '0x0000000000000000000000000000000000000000',
            },
            {
              name: 'USDC',
              address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eb48',
              chainId: '0x1',
            },
            {
              address: '0xaf88d065e77c8cC2239327C5EDb3A432268e5831',
              chainId: '0xa4b1',
              name: 'USDC',
            },
            {
              address: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
              chainId: '0x1',
              name: 'USDT',
            },
            {
              name: 'USDT',
              address: '0x55d398326f99059fF775485246999027B3197955',
              chainId: '0x38',
            },
            {
              name: 'ETH',
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0xa4b1',
            },
            {
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0x2105',
              name: 'ETH',
            },
            {
              address: '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9',
              chainId: '0xa4b1',
              name: 'USDT',
            },
            {
              chainId: '0x38',
              name: 'USDC',
              address: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
            },
            {
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0x38',
              name: 'BNB',
            },
            {
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0x89',
              name: 'POL',
            },
            {
              name: 'MUSD',
              address: '0xe2fceAc20813592220b8C56999000d08C7844E6c',
              chainId: '0x1',
            },
            {
              address: '0xaca92e438df0b2401ff60da7e4337b687a2435da',
              chainId: '0x1',
              name: 'mUSD',
            },
            {
              chainId: '0x1',
              name: 'aEthUSDC',
              address: '0x98c23e9d8f34fefb1b7bd6a91b7ff122f4e16f5c',
            },
            {
              name: 'aEthUSDT',
              address: '0x23878914efe38d27c4d67ab83ed1b93a74d4086a',
              chainId: '0x1',
            },
            {
              address: '0x6b175474e89094c44da98b954eedeac495271d0f',
              chainId: '0x1',
              name: 'DAI',
            },
            {
              name: 'aEthDAI',
              address: '0x018008bfb33d285247a21d44e50697654f754e63',
              chainId: '0x1',
            },
            {
              chainId: '0x2105',
              name: 'USDC',
              address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
            },
            {
              name: 'aBasUSDC',
              address: '0x4e65fe4dba92790696d040ac24aa414708f5c0ab',
              chainId: '0x2105',
            },
            {
              name: 'aBnbUSDC',
              address: '0x00901a076785e0906d1028c7d6372d247bec7d61',
              chainId: '0x38',
            },
            {
              name: 'aBnbUSDT',
              address: '0xa9251ca9de909cb71783723713b21e4233fbf1b1',
              chainId: '0x38',
            },
            {
              name: 'USDC',
              address: '0x754704bc059f8c67012fed69bc8a327a5aafb603',
              chainId: '0x8f',
            },
            {
              name: 'mUSD',
              address: '0xaca92e438df0b2401ff60da7e4337b687a2435da',
              chainId: '0x8f',
            },
            {
              chainId: '0xa4b1',
              name: 'aArbUSDC',
              address: '0x724dc807b04555b71ed48a6896b6f41593b8c637',
            },
            {
              name: 'mUSD',
              address: '0xaca92e438df0b2401ff60da7e4337b687a2435da',
              chainId: '0xe708',
            },
          ],
          perpsDeposit: [
            {
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0x1',
              name: 'ETH',
            },
            {
              name: 'USDC',
              address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eb48',
              chainId: '0x1',
            },
            {
              name: 'USDC',
              address: '0xaf88d065e77c8cC2239327C5EDb3A432268e5831',
              chainId: '0xa4b1',
            },
            {
              name: 'USDT',
              address: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
              chainId: '0x1',
            },
            {
              name: 'USDT',
              address: '0x55d398326f99059fF775485246999027B3197955',
              chainId: '0x38',
            },
            {
              chainId: '0xa4b1',
              name: 'ETH',
              address: '0x0000000000000000000000000000000000000000',
            },
            {
              chainId: '0x2105',
              name: 'ETH',
              address: '0x0000000000000000000000000000000000000000',
            },
            {
              address: '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9',
              chainId: '0xa4b1',
              name: 'USDT',
            },
            {
              address: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
              chainId: '0x38',
              name: 'USDC',
            },
            {
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0x38',
              name: 'BNB',
            },
            {
              name: 'POL',
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0x89',
            },
            {
              address: '0xe2fceAc20813592220b8C56999000d08C7844E6c',
              chainId: '0x1',
              name: 'MUSD',
            },
          ],
          perpsDepositAndOrder: [
            {
              name: 'ETH',
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0x1',
            },
            {
              address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eb48',
              chainId: '0x1',
              name: 'USDC',
            },
            {
              address: '0xaf88d065e77c8cC2239327C5EDb3A432268e5831',
              chainId: '0xa4b1',
              name: 'USDC',
            },
            {
              name: 'USDT',
              address: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
              chainId: '0x1',
            },
            {
              chainId: '0x38',
              name: 'USDT',
              address: '0x55d398326f99059fF775485246999027B3197955',
            },
            {
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0xa4b1',
              name: 'ETH',
            },
            {
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0x2105',
              name: 'ETH',
            },
            {
              chainId: '0xa4b1',
              name: 'USDT',
              address: '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9',
            },
            {
              address: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
              chainId: '0x38',
              name: 'USDC',
            },
            {
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0x38',
              name: 'BNB',
            },
            {
              name: 'POL',
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0x89',
            },
            {
              name: 'MUSD',
              address: '0xe2fceAc20813592220b8C56999000d08C7844E6c',
              chainId: '0x1',
            },
          ],
          perpsWithdraw: [
            {
              address: '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
              chainId: '0x1',
              name: 'mUSD',
            },
          ],
        },
        default: [],
      },
      blockedTokens: {
        default: {
          tokens: [
            {
              address: '0x33A3d962955A3862C8093D1273344719f03cA17C',
              chainId: '0x38',
            },
            {
              chainId: '0x1',
              address: '0x66a3c2fa3e467aa586e90912f977e648589cabaf',
            },
            {
              address: '0x1D2F0da169ceB9fC7B3144628dB156f3F6c60dBE',
              chainId: '0x38',
            },
            {
              address: '0x5ca42204cdaa70d5c773946e69de942b85ca6706',
              chainId: '0x38',
            },
            {
              address: '0x683e9dcf085e5efcc7925858aace94d4b8882024',
              chainId: '0x38',
            },
            {
              chainId: '0x38',
              address: '0xe90d1567ecEF9282CC1AB348D9e9E2ac95659B99',
            },
            {
              address: '0xEF1f39d8391cdDcaee62b8b383cB992F46a6ce4f',
              chainId: '0x38',
            },
            {
              address: '0xf0f9D895aCa5c8678f706FB8216fa22957685A13',
              chainId: '0x1',
            },
            {
              chainId: '0x38',
              address: '0xb1ced2e320e3f4c8e3511b1dc59203303493f382',
            },
            {
              address: '0x73a15fed60bf67631dc6cd7bc5b6e8da8190acf5',
              chainId: '0x1',
            },
            {
              address: '0xfecbda1b8dbd73c4eea7843c04db816107fa6666',
              chainId: '0x38',
            },
            {
              chainId: '0x38',
              address: '0x8C907e0a72C3d55627E853f4ec6a96b0C8771145',
            },
            {
              address: '0x619940C0F69f1612245f94b7659403623239Fb20',
              chainId: '0x38',
            },
            {
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0x8f',
            },
          ],
          chainIds: ['0xaa36a7', '0xe705', '0x4cef52', '0x531'],
        },
        overrides: {},
      },
      minimumRequiredTokenBalance: 10,
    },
    status: FeatureFlagStatus.Active,
  },

  confirmations_transactions: {
    name: 'confirmations_transactions',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      acceleratedPolling: {
        perChainConfig: {
          '0xa1337': {
            name: 'XAI',
            blockTime: 250,
            chainId: '660279',
            countMax: 15,
            intervalMs: 500,
          },
          '0x1388': {
            chainId: '5000',
            countMax: 10,
            intervalMs: 1300,
            name: 'MANTLE',
            blockTime: 2000,
          },
          '0x1ecf': {
            intervalMs: 500,
            name: 'KINTO',
            blockTime: 250,
            chainId: '7887',
            countMax: 15,
          },
          '0xa867': {
            countMax: 10,
            intervalMs: 800,
            name: 'HEMI',
            blockTime: 1200,
            chainId: '43111',
          },
          '0x74c': {
            blockTime: 2000,
            chainId: '1868',
            countMax: 10,
            intervalMs: 1300,
            name: 'SONEIUM',
          },
          '0x1142c': {
            intervalMs: 500,
            name: 'PROOF_OF_PLAY_APEX',
            blockTime: 250,
            chainId: '70700',
            countMax: 15,
          },
          '0x13e31': {
            blockTime: 2000,
            chainId: '81457',
            countMax: 10,
            intervalMs: 1300,
            name: 'BLAST',
          },
          '0x38': {
            name: 'BNB',
            blockTime: 1000,
            chainId: '56',
            countMax: 10,
            intervalMs: 700,
          },
          '0xa4b1': {
            blockTime: 250,
            chainId: '42161',
            countMax: 15,
            intervalMs: 500,
            name: 'ARBITRUM_ONE',
          },
          '0x16fd8': {
            blockTime: 250,
            chainId: '94168',
            countMax: 15,
            intervalMs: 500,
            name: 'LUMITERRA',
          },
          '0x28c58': {
            blockTime: 6000,
            chainId: '167000',
            countMax: 10,
            intervalMs: 3000,
            name: 'TAIKO',
          },
          '0x18c6': {
            name: 'MEGAETH_TESTNET',
            blockTime: 4000,
            chainId: '6342',
            countMax: 10,
            intervalMs: 2700,
          },
          '0x7ea': {
            intervalMs: 1300,
            name: 'EDGELESS',
            blockTime: 2000,
            chainId: '2026',
            countMax: 10,
          },
          '0x62ef': {
            countMax: 15,
            intervalMs: 500,
            name: 'EVERCLEAR',
            blockTime: 250,
            chainId: '25327',
          },
          '0xa0c71fd': {
            blockTime: 2000,
            chainId: '168587773',
            countMax: 10,
            intervalMs: 1300,
            name: 'BLAST_SEPOLIA',
          },
          '0xcc': {
            blockTime: 1000,
            chainId: '204',
            countMax: 10,
            intervalMs: 700,
            name: 'OPBNB',
          },
          '0x9c4400': {
            blockTime: 250,
            chainId: '10241024',
            countMax: 15,
            intervalMs: 500,
            name: 'ALIENX',
          },
          '0xa6': {
            countMax: 10,
            intervalMs: 1100,
            name: 'OMNI',
            blockTime: 1667,
            chainId: '166',
          },
          '0x6c1': {
            chainId: '1729',
            countMax: 15,
            intervalMs: 500,
            name: 'REYA',
            blockTime: 250,
          },
          '0x82750': {
            chainId: '534352',
            countMax: 10,
            intervalMs: 2000,
            name: 'SCROLL',
            blockTime: 3000,
          },
          '0x8173': {
            chainId: '33139',
            countMax: 15,
            intervalMs: 500,
            name: 'APECHAIN',
            blockTime: 250,
          },
          '0x531': {
            blockTime: 333,
            chainId: '1329',
            countMax: 15,
            intervalMs: 500,
            name: 'SEI',
          },
          '0x128ca': {
            chainId: '75978',
            countMax: 15,
            intervalMs: 500,
            name: 'FUSION',
            blockTime: 250,
          },
          '0x1': {
            intervalMs: 3000,
            name: 'ETHEREUM',
            blockTime: 12000,
            chainId: '1',
            countMax: 10,
          },
          '0x15b43': {
            chainId: '88899',
            countMax: 15,
            intervalMs: 500,
            name: 'UNITE',
            blockTime: 250,
          },
          '0x3e7': {
            blockTime: 1000,
            chainId: '999',
            countMax: 10,
            intervalMs: 700,
            name: 'HYPEREVM',
          },
          '0x13bf8': {
            name: 'ONYX',
            blockTime: 250,
            chainId: '80888',
            countMax: 15,
            intervalMs: 500,
          },
          '0xd7cc': {
            countMax: 15,
            intervalMs: 500,
            name: 'SUPERPOSITION',
            blockTime: 250,
            chainId: '55244',
          },
          '0x13c23': {
            countMax: 15,
            intervalMs: 500,
            name: 'FORTA',
            blockTime: 250,
            chainId: '80931',
          },
          '0xe708': {
            countMax: 10,
            intervalMs: 1300,
            name: 'LINEA',
            blockTime: 2000,
            chainId: '59144',
          },
          '0x7c5': {
            name: 'LYDIA',
            blockTime: 250,
            chainId: '1989',
            countMax: 15,
            intervalMs: 500,
          },
          '0x659': {
            intervalMs: 500,
            name: 'GRAVITY',
            blockTime: 250,
            chainId: '1625',
            countMax: 15,
          },
          '0x279f': {
            name: 'MONAD_TESTNET',
            blockTime: 500,
            chainId: '10143',
            countMax: 15,
            intervalMs: 500,
          },
          '0x1042': {
            name: 'SX_ROLLUP',
            blockTime: 250,
            chainId: '4162',
            countMax: 15,
            intervalMs: 500,
          },
          '0x18232': {
            name: 'PLUME',
            blockTime: 667,
            chainId: '98866',
            countMax: 15,
            intervalMs: 500,
          },
          '0xc350': {
            chainId: '50000',
            countMax: 15,
            intervalMs: 500,
            name: 'CITRONUS',
            blockTime: 250,
          },
          '0x52415249': {
            countMax: 15,
            intervalMs: 500,
            name: 'RARIBLE',
            blockTime: 250,
            chainId: '1380012617',
          },
          '0x88b': {
            chainId: '2187',
            countMax: 15,
            intervalMs: 500,
            name: 'GAME7',
            blockTime: 250,
          },
          '0x34a1': {
            name: 'IMMUTABLE_TESTNET',
            blockTime: 2000,
            chainId: '13473',
            countMax: 10,
            intervalMs: 1300,
          },
          '0xe49b1': {
            countMax: 15,
            intervalMs: 500,
            name: 'LOGX',
            blockTime: 250,
            chainId: '936369',
          },
          '0xa86a': {
            countMax: 10,
            intervalMs: 700,
            name: 'AVALANCHE',
            blockTime: 1000,
            chainId: '43114',
          },
          '0x171': {
            chainId: '369',
            countMax: 10,
            intervalMs: 3000,
            name: 'PULSECHAIN',
            blockTime: 10000,
          },
          '0xaa36a7': {
            name: 'ETHEREUM_SEPOLIA',
            blockTime: 12000,
            chainId: '11155111',
            countMax: 10,
            intervalMs: 3000,
          },
          '0x9dd': {
            chainId: '2525',
            countMax: 15,
            intervalMs: 500,
            name: 'INEVM',
            blockTime: 250,
          },
          '0x46f': {
            intervalMs: 1300,
            name: 'LISK',
            blockTime: 2000,
            chainId: '1135',
            countMax: 10,
          },
          '0xd0d0': {
            blockTime: 250,
            chainId: '53456',
            countMax: 15,
            intervalMs: 500,
            name: 'DODO',
          },
          '0xbde31': {
            intervalMs: 500,
            name: 'WINR',
            blockTime: 250,
            chainId: '777777',
            countMax: 15,
          },
          '0x11c3': {
            name: 'TRUMPCHAIN',
            blockTime: 250,
            chainId: '4547',
            countMax: 15,
            intervalMs: 500,
          },
          '0x76adf1': {
            countMax: 10,
            intervalMs: 1300,
            name: 'ZORA',
            blockTime: 2000,
            chainId: '7777777',
          },
          '0x7cc': {
            intervalMs: 500,
            name: 'SANKO',
            blockTime: 250,
            chainId: '1996',
            countMax: 15,
          },
          '0xe34': {
            chainId: '3636',
            countMax: 10,
            intervalMs: 3000,
            name: 'BOTANIX_TESTNET',
            blockTime: 6000,
          },
          '0x725': {
            chainId: '1829',
            countMax: 15,
            intervalMs: 500,
            name: 'PLAYBLOCK',
            blockTime: 250,
          },
          '0x2ba': {
            name: 'MATCHAIN',
            blockTime: 2000,
            chainId: '698',
            countMax: 10,
            intervalMs: 1300,
          },
          '0x2eb': {
            countMax: 10,
            intervalMs: 700,
            name: 'FLOW',
            blockTime: 1000,
            chainId: '747',
          },
          '0x2105': {
            blockTime: 2000,
            chainId: '8453',
            countMax: 10,
            intervalMs: 1300,
            name: 'BASE',
          },
          '0x974': {
            intervalMs: 500,
            name: 'DOGELON',
            blockTime: 250,
            chainId: '2420',
            countMax: 15,
          },
          '0xa9': {
            intervalMs: 1300,
            name: 'MANTA',
            blockTime: 2000,
            chainId: '169',
            countMax: 10,
          },
          '0x5d979': {
            blockTime: 250,
            chainId: '383353',
            countMax: 15,
            intervalMs: 500,
            name: 'CHEESE',
          },
          '0x8274f': {
            blockTime: 4667,
            chainId: '534351',
            countMax: 10,
            intervalMs: 3000,
            name: 'SCROLL_SEPOLIA',
          },
          '0xaa37dc': {
            name: 'OPTIMISM_SEPOLIA',
            blockTime: 2000,
            chainId: '11155420',
            countMax: 10,
            intervalMs: 1300,
          },
          '0x1713c': {
            countMax: 15,
            intervalMs: 500,
            name: 'IDEX',
            blockTime: 250,
            chainId: '94524',
          },
          '0x123': {
            chainId: '291',
            countMax: 10,
            intervalMs: 1300,
            name: 'ORDERLY',
            blockTime: 2000,
          },
          '0x343b': {
            intervalMs: 1300,
            name: 'IMMUTABLE',
            blockTime: 2000,
            chainId: '13371',
            countMax: 10,
          },
          '0x1b59': {
            intervalMs: 2400,
            name: 'ZETACHAIN_TESTNET',
            blockTime: 3667,
            chainId: '7001',
            countMax: 10,
          },
          '0xb67d2': {
            blockTime: 1000,
            chainId: '747474',
            countMax: 10,
            intervalMs: 700,
            name: 'KATANA',
          },
          '0x2611': {
            countMax: 10,
            intervalMs: 700,
            name: 'PLASMA',
            blockTime: 1000,
            chainId: '9745',
          },
          '0x19': {
            intervalMs: 500,
            name: 'CRONOS',
            blockTime: 667,
            chainId: '25',
            countMax: 15,
          },
          '0x13a43': {
            intervalMs: 500,
            name: 'GEO_GENESIS',
            blockTime: 250,
            chainId: '80451',
            countMax: 15,
          },
          '0x9c4401': {
            intervalMs: 500,
            name: 'ALIENX_TESTNET',
            blockTime: 250,
            chainId: '10241025',
            countMax: 15,
          },
          '0x13881': {
            blockTime: 2000,
            chainId: '80001',
            countMax: 10,
            intervalMs: 1300,
            name: 'POLYGON_MUMBAI',
          },
          '0x82': {
            intervalMs: 1300,
            name: 'UNICHAIN',
            blockTime: 2000,
            chainId: '130',
            countMax: 10,
          },
          '0x98967f': {
            intervalMs: 500,
            name: 'FLUENCE',
            blockTime: 250,
            chainId: '9999999',
            countMax: 15,
          },
          '0x99797f': {
            chainId: '10058111',
            countMax: 15,
            intervalMs: 500,
            name: 'SPOTLIGHT',
            blockTime: 250,
          },
          '0x144': {
            intervalMs: 700,
            name: 'ZKSYNC',
            blockTime: 1000,
            chainId: '324',
            countMax: 10,
          },
          '0xf4290': {
            name: 'SCOREKOUNT',
            blockTime: 250,
            chainId: '1000080',
            countMax: 15,
            intervalMs: 500,
          },
          '0x34fb5e38': {
            blockTime: 2000,
            chainId: '888888888',
            countMax: 10,
            intervalMs: 1300,
            name: 'ANXIENT8',
          },
          '0xe8': {
            name: 'LENS',
            blockTime: 48333,
            chainId: '232',
            countMax: 10,
            intervalMs: 3000,
          },
          '0x15eb': {
            chainId: '5611',
            countMax: 10,
            intervalMs: 700,
            name: 'OPBNB_TESTNET',
            blockTime: 1000,
          },
          '0x4268': {
            name: 'ETHEREUM_HOLESKY',
            blockTime: 4000,
            chainId: '17000',
            countMax: 10,
            intervalMs: 2700,
          },
          '0xe35': {
            name: 'BOTANIX',
            blockTime: 4333,
            chainId: '3637',
            countMax: 10,
            intervalMs: 2900,
          },
          '0x14a34': {
            countMax: 15,
            intervalMs: 500,
            name: 'BASE_SEPOLIA_TESTNET',
            blockTime: 250,
            chainId: '84532',
          },
          '0xfc': {
            blockTime: 2000,
            chainId: '252',
            countMax: 10,
            intervalMs: 1300,
            name: 'FRAXTAL',
          },
          '0xb9': {
            name: 'MINT',
            blockTime: 2000,
            chainId: '185',
            countMax: 10,
            intervalMs: 1300,
          },
          '0x134b3cf': {
            chainId: '20231119',
            countMax: 15,
            intervalMs: 500,
            name: 'DERI',
            blockTime: 250,
          },
          '0x8279': {
            intervalMs: 500,
            name: 'SLINGSHOTDAO',
            blockTime: 250,
            chainId: '33401',
            countMax: 15,
          },
          '0x15a9': {
            name: 'DUCK',
            blockTime: 250,
            chainId: '5545',
            countMax: 15,
            intervalMs: 500,
          },
          '0x64': {
            name: 'GNOSIS',
            blockTime: 5000,
            chainId: '100',
            countMax: 10,
            intervalMs: 3000,
          },
          '0x13882': {
            blockTime: 2000,
            chainId: '80002',
            countMax: 10,
            intervalMs: 1300,
            name: 'POLYGON_AMOY',
          },
          '0xb1c9': {
            intervalMs: 500,
            name: 'BLESSNET',
            blockTime: 250,
            chainId: '45513',
            countMax: 15,
          },
          '0x3023': {
            intervalMs: 500,
            name: 'HUDDLE01',
            blockTime: 250,
            chainId: '12323',
            countMax: 15,
          },
          '0xa3c3': {
            intervalMs: 500,
            name: 'EDUCHAIN',
            blockTime: 250,
            chainId: '41923',
            countMax: 15,
          },
          '0x163e7': {
            blockTime: 250,
            chainId: '91111',
            countMax: 15,
            intervalMs: 500,
            name: 'HENEZ',
          },
          '0xa1ef': {
            intervalMs: 500,
            name: 'ALEPH_ZERO',
            blockTime: 250,
            chainId: '41455',
            countMax: 15,
          },
          '0x2780b': {
            name: 'EVENTUM',
            blockTime: 250,
            chainId: '161803',
            countMax: 15,
            intervalMs: 500,
          },
          '0xa33fc': {
            name: 'CONWAI',
            blockTime: 250,
            chainId: '668668',
            countMax: 15,
            intervalMs: 500,
          },
          '0x515': {
            blockTime: 2000,
            chainId: '1301',
            countMax: 10,
            intervalMs: 1300,
            name: 'UNICHAIN_SEPOLIA',
          },
          '0x42af': {
            blockTime: 250,
            chainId: '17071',
            countMax: 15,
            intervalMs: 500,
            name: 'ONCHAIN_POINTS',
          },
          '0x2a': {
            countMax: 10,
            intervalMs: 2700,
            name: 'LUKSO',
            blockTime: 4000,
            chainId: '42',
          },
          '0x316b8': {
            intervalMs: 500,
            name: 'BLOCKFIT',
            blockTime: 250,
            chainId: '202424',
            countMax: 15,
          },
          '0x32': {
            name: 'XDC',
            blockTime: 2000,
            chainId: '50',
            countMax: 10,
            intervalMs: 1300,
          },
          '0x28c61': {
            intervalMs: 2700,
            name: 'TAIKO_HEKLA',
            blockTime: 4000,
            chainId: '167009',
            countMax: 10,
          },
          '0xab5': {
            blockTime: 1000,
            chainId: '2741',
            countMax: 10,
            intervalMs: 700,
            name: 'ABSTRACT',
          },
          '0x2b2': {
            countMax: 10,
            intervalMs: 1300,
            name: 'REDSTONE',
            blockTime: 2000,
            chainId: '690',
          },
          '0xfa': {
            intervalMs: 2700,
            name: 'FANTOM',
            blockTime: 4000,
            chainId: '250',
            countMax: 10,
          },
          '0xca74': {
            name: 'CHAINBOUNTY',
            blockTime: 250,
            chainId: '51828',
            countMax: 15,
            intervalMs: 500,
          },
          '0x138de': {
            blockTime: 2000,
            chainId: '80094',
            countMax: 10,
            intervalMs: 1300,
            name: 'BERACHAIN',
          },
          '0x2272': {
            blockTime: 250,
            chainId: '8818',
            countMax: 15,
            intervalMs: 500,
            name: 'CLINK',
          },
          '0x1406f40': {
            countMax: 15,
            intervalMs: 500,
            name: 'CORN',
            blockTime: 250,
            chainId: '21000000',
          },
          '0x8f': {
            intervalMs: 500,
            name: 'MONAD',
            blockTime: 500,
            chainId: '143',
            countMax: 15,
          },
          '0x27bc86aa': {
            chainId: '666666666',
            countMax: 15,
            intervalMs: 500,
            name: 'DEGEN_CHAIN',
            blockTime: 250,
          },
          '0x13f8': {
            countMax: 10,
            intervalMs: 1300,
            name: 'HAM',
            blockTime: 2000,
            chainId: '5112',
          },
          '0x1b58': {
            countMax: 10,
            intervalMs: 2400,
            name: 'ZETACHAIN',
            blockTime: 3667,
            chainId: '7000',
          },
          '0xb5f': {
            intervalMs: 500,
            name: 'HYTOPIA',
            blockTime: 250,
            chainId: '2911',
            countMax: 15,
          },
          '0xa': {
            intervalMs: 1300,
            name: 'OPTIMISM',
            blockTime: 2000,
            chainId: '10',
            countMax: 10,
          },
          '0x6f0': {
            intervalMs: 500,
            name: 'INJECTIVE',
            blockTime: 667,
            chainId: '1776',
            countMax: 15,
          },
          '0x13a': {
            countMax: 10,
            intervalMs: 3000,
            name: 'FILECOIN',
            blockTime: 30000,
            chainId: '314',
          },
          '0x2f0': {
            countMax: 15,
            intervalMs: 500,
            name: 'RIVALZ',
            blockTime: 250,
            chainId: '752',
          },
          '0x88bb0': {
            countMax: 10,
            intervalMs: 3000,
            name: 'HOODI',
            blockTime: 12000,
            chainId: '560048',
          },
          '0x1142d': {
            chainId: '70701',
            countMax: 15,
            intervalMs: 500,
            name: 'PROOF_OF_PLAY_BOSS',
            blockTime: 250,
          },
          '0xa4ba': {
            countMax: 15,
            intervalMs: 500,
            name: 'ARBITRUM_NOVA',
            blockTime: 250,
            chainId: '42170',
          },
          '0xfee': {
            intervalMs: 500,
            name: 'COMETH',
            blockTime: 250,
            chainId: '4078',
            countMax: 15,
          },
          '0x813df': {
            chainId: '529375',
            countMax: 15,
            intervalMs: 500,
            name: 'LAYER_K',
            blockTime: 250,
          },
          '0x1331': {
            name: 'API3',
            blockTime: 250,
            chainId: '4913',
            countMax: 15,
            intervalMs: 500,
          },
          '0x89': {
            intervalMs: 1300,
            name: 'POLYGON',
            blockTime: 2000,
            chainId: '137',
            countMax: 10,
          },
          '0xe705': {
            chainId: '59141',
            countMax: 10,
            intervalMs: 1300,
            name: 'LINEA_SEPOLIA',
            blockTime: 2000,
          },
          '0x142b6': {
            countMax: 15,
            intervalMs: 500,
            name: 'VEMP',
            blockTime: 250,
            chainId: '82614',
          },
          '0x61': {
            intervalMs: 500,
            name: 'BNB_TESTNET',
            blockTime: 333,
            chainId: '97',
            countMax: 15,
          },
          '0x16876': {
            countMax: 15,
            intervalMs: 500,
            name: 'MIRACLE',
            blockTime: 250,
            chainId: '92278',
          },
          '0xe4': {
            intervalMs: 500,
            name: 'MIND',
            blockTime: 250,
            chainId: '228',
            countMax: 15,
          },
          '0x3bd': {
            name: 'LYRA',
            blockTime: 2000,
            chainId: '957',
            countMax: 10,
            intervalMs: 1300,
          },
          '0x1b254': {
            blockTime: 250,
            chainId: '111188',
            countMax: 15,
            intervalMs: 500,
            name: 'REAL',
          },
          '0x868b': {
            chainId: '34443',
            countMax: 10,
            intervalMs: 1300,
            name: 'MODE',
            blockTime: 2000,
          },
        },
        defaultCountMax: 10,
        defaultIntervalMs: 3000,
      },
      batchSizeLimit: 10,
      gasEstimateFallback: {
        perChainConfig: {
          '0x1237': {
            fixed: 25000000,
          },
          '0x279f': {
            fixed: 1000000,
          },
        },
      },
      gasFeeRandomisation: {
        randomisedGasFeeDigits: {
          '0x2105': 5,
        },
      },
      replaceUnderpricedDappGasFees: {
        perChainConfig: {
          '0x13b2': true,
        },
      },
      timeoutAttempts: {
        default: 30,
        perChainConfig: {
          '0xa4b1': 800,
          '0x2105': 100,
          '0x38': 300,
          '0x3e7': 240,
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  contentfulCarouselEnabled: {
    name: 'contentfulCarouselEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  depositConfig: {
    name: 'depositConfig',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      features: {
        metamaskUsdEnabled: true,
      },
      minimumVersion: '7.53.0',
      providerApiKey: '57bdc22b-9196-4e6b-a867-a1a410aa8545',
      providerFrontendAuth:
        '8uZwe_A252cPvqEU4bsi4xPaKC*705GcM4FfriahLWAL!gucJR74mhBt_kGpTdf7E1ic_d9cK47KZRWUypHpcCv6yL0Fi3DzextE',
      active: true,
      entrypoints: {
        walletActions: false,
      },
    },
    status: FeatureFlagStatus.Active,
  },

  earnFeatureFlagTemplate: {
    name: 'earnFeatureFlagTemplate',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  earnMerklCampaignClaiming: {
    name: 'earnMerklCampaignClaiming',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '7.66.0',
    },
    status: FeatureFlagStatus.Active,
  },

  earnMusdConversionAssetOverviewCtaEnabled: {
    name: 'earnMusdConversionAssetOverviewCtaEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  earnMusdConversionCtaTokens: {
    name: 'earnMusdConversionCtaTokens',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      '0xe708': ['USDC', 'USDT', 'DAI'],
      '0x1': ['USDC', 'USDT', 'DAI'],
    },
    status: FeatureFlagStatus.Active,
  },

  earnMusdConversionFlowEnabled: {
    name: 'earnMusdConversionFlowEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  earnMusdConversionGeoBlockedCountries: {
    name: 'earnMusdConversionGeoBlockedCountries',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      blockedRegions: ['GB'],
    },
    status: FeatureFlagStatus.Active,
  },

  earnMusdConversionMinAssetBalanceRequired: {
    name: 'earnMusdConversionMinAssetBalanceRequired',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: 0.01,
    status: FeatureFlagStatus.Active,
  },

  earnMusdConversionRewardsUiEnabled: {
    name: 'earnMusdConversionRewardsUiEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  earnMusdConversionTokenListItemCtaEnabled: {
    name: 'earnMusdConversionTokenListItemCtaEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '0.0.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  earnMusdConvertibleTokensAllowlist: {
    name: 'earnMusdConvertibleTokensAllowlist',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      '0xe708': ['USDC', 'USDT', 'DAI'],
      '0x1': ['USDC', 'USDT', 'DAI'],
    },
    status: FeatureFlagStatus.Active,
  },

  earnMusdConvertibleTokensBlocklist: {
    name: 'earnMusdConvertibleTokensBlocklist',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {},
    status: FeatureFlagStatus.Active,
  },

  earnMusdCtaEnabled: {
    name: 'earnMusdCtaEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '0.0.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  earnMusdTokenRegistrationChainIds: {
    name: 'earnMusdTokenRegistrationChainIds',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      chainIds: ['0x1', '0xe708', '0x8f'],
    },
    status: FeatureFlagStatus.Active,
  },

  earnPooledStakingEnabled: {
    name: 'earnPooledStakingEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '7.47.0',
    },
    status: FeatureFlagStatus.Active,
  },

  earnPooledStakingServiceInterruptionBannerEnabled: {
    name: 'earnPooledStakingServiceInterruptionBannerEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  earnStablecoinLendingEnabled: {
    name: 'earnStablecoinLendingEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '7.51.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  earnStablecoinLendingServiceInterruptionBannerEnabled: {
    name: 'earnStablecoinLendingServiceInterruptionBannerEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '0.0.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  enableMultichainAccounts: {
    name: 'enableMultichainAccounts',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      featureVersion: '1',
      minimumVersion: '7.53.0',
    },
    status: FeatureFlagStatus.Active,
  },

  enableMultichainAccountsState2: {
    name: 'enableMultichainAccountsState2',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      featureVersion: '2',
      minimumVersion: '7.57.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  extensionUxPna25: {
    name: 'extensionUxPna25',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  forceRampsStagingEnvironment: {
    name: 'forceRampsStagingEnvironment',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  fullPageAccountList: {
    name: 'fullPageAccountList',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  galileoAppleWalletInAppProvisioningEnabled: {
    name: 'galileoAppleWalletInAppProvisioningEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '7.74.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  galileoGoogleWalletInAppProvisioningEnabled: {
    name: 'galileoGoogleWalletInAppProvisioningEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '7.73.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  gasFeesSponsoredNetwork: {
    name: 'gasFeesSponsoredNetwork',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      '0x531': true,
      '0x8f': true,
      '0x38': false,
    },
    status: FeatureFlagStatus.Active,
  },

  homepageRedesignV1: {
    name: 'homepageRedesignV1',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '7.59',
    },
    status: FeatureFlagStatus.Active,
  },

  homepageSectionsV1: {
    name: 'homepageSectionsV1',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '7.70.0',
    },
    status: FeatureFlagStatus.Active,
  },

  legacyIosGoogleConfigEnabled: {
    name: 'legacyIosGoogleConfigEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  metalCardCheckoutEnabled: {
    name: 'metalCardCheckoutEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '0.0.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  mobileMinimumVersions: {
    name: 'mobileMinimumVersions',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      appleMinimumOS: 6,
      androidMinimumAPIVersion: 21,
      appMinimumBuild: 8096,
    },
    status: FeatureFlagStatus.Active,
  },

  mobileUxNetworkManagement: {
    name: 'mobileUxNetworkManagement',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '7.68.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  moneyAccount: {
    name: 'moneyAccount',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      moneyAccountWithdrawEnabled: false,
      moneyAccountDepositEnabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  moneyEnableMoneyAccount: {
    name: 'moneyEnableMoneyAccount',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  moneyHomeScreenEnabled: {
    name: 'moneyHomeScreenEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  nonZeroUnusedApprovals: {
    name: 'nonZeroUnusedApprovals',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      'https://aerodrome.finance',
      'https://www.aerodrome.finance',
      'https://app.bio.xyz',
      'https://app.ethena.fi',
      'https://app.euler.finance',
      'https://app.rocketx.exchange',
      'https://app.seer.pm',
      'https://app.sky.money',
      'https://app.spark.fi',
      'https://app.tea-fi.com',
      'https://app.uniswap.org',
      'https://bridge.gravity.xyz',
      'https://dev-relay-sdk.vercel.app',
      'https://evm.ekubo.org',
      'https://flaunch.gg',
      'https://fluid.io',
      'https://flyingtulip.com',
      'https://jumper.exchange',
      'https://jumper.xyz',
      'https://linea.build',
      'https://pancakeswap.finance',
      'https://privacypools.com',
      'https://relay.link',
      'https://revoke.cash',
      'https://staging.relay.link',
      'https://superbridge.app',
      'https://swap.defillama.com',
      'https://toros.finance',
      'https://velodrome.finance',
      'https://walletstats.io',
      'https://www.bungee.exchange',
      'https://www.dev.relay.link',
      'https://www.fxhash.xyz',
      'https://www.hydrex.fi',
      'https://www.relay.link',
      'https://yearn.fi',
      'https://app.teller.org',
      'https://kalshi.com',
      'https://app.carbondefi.xyz',
      'https://celo.carbondefi.xyz',
      'https://sei.carbondefi.xyz',
      'https://matcha.xyz',
      'https://app.trysweep.finance',
      'https://app.ens.domains',
      'https://app.mibboverse.io',
    ],
    status: FeatureFlagStatus.Active,
  },

  otaUpdatesEnabled: {
    name: 'otaUpdatesEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '7.65.0',
    },
    status: FeatureFlagStatus.Active,
  },

  pepsSamplePhasedRolloutFlag: {
    name: 'pepsSamplePhasedRolloutFlag',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  perpsAbtestButtonColor: {
    name: 'perpsAbtestButtonColor',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: 'monochrome',
    status: FeatureFlagStatus.Active,
  },

  perpsFeedbackEnabled: {
    name: 'perpsFeedbackEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '7.62.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  perpsHip3AllowlistMarkets: {
    name: 'perpsHip3AllowlistMarkets',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: 'xyz:*',
    status: FeatureFlagStatus.Active,
  },

  perpsHip3BlocklistMarkets: {
    name: 'perpsHip3BlocklistMarkets',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: '',
    status: FeatureFlagStatus.Active,
  },

  perpsHip3Enabled: {
    name: 'perpsHip3Enabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '7.60.4',
    },
    status: FeatureFlagStatus.Active,
  },

  perpsMyxProviderEnabled: {
    name: 'perpsMyxProviderEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '7.70.0',
    },
    status: FeatureFlagStatus.Active,
  },

  perpsOrderBookEnabled: {
    name: 'perpsOrderBookEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '7.68.0',
    },
    status: FeatureFlagStatus.Active,
  },

  perpsPayWithAnyTokenAllowlistAssets: {
    name: 'perpsPayWithAnyTokenAllowlistAssets',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault:
      '0x1.0x0000000000000000000000000000000000000000,0x1.0xdac17f958d2ee523a2206206994597c13d831ec7,0x1.0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48,0x1.0xaca92e438df0b2401ff60da7e4337b687a2435da,0x1.0x2260fac5e5542a773aa44fbcfedf7c193bc2c599,0xa4b1.0x0000000000000000000000000000000000000000,0xa4b1.0xfd086bc7cd5c481dcc9c85ebe478a1c0b69fcbb9,0xa4b1.0xaf88d065e77c8cc2239327c5edb3a432268e5831,0xa4b1.0x2f2a2543b76a4166549f7aab2e75bef0aefc5b0f,0x2105.0x0000000000000000000000000000000000000000,0x2105.0x833589fcd6edb6e08f4c7c32d4f71b54bda02913,0x2105.0x0555e30da8f98308edb960aa94c0db47230d2b9c,0xe708.0x0000000000000000000000000000000000000000,0xe708.0xa219439258ca9da29e9cc4ce5596924745e12b93,0xe708.0x176211869ca2b568f2a7d4ee941e073a821ee1ff,0xe708.0xaca92e438df0b2401ff60da7e4337b687a2435da,0x38.0x0000000000000000000000000000000000000000,0x38.0x55d398326f99059ff775485246999027b3197955,0x38.0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d,0x38.0xaca92e438df0b2401ff60da7e4337b687a2435da,0x38.0x7130d2a12b9bcbfae4f2634d864a1ee1ce3ead9c,0x89.0x0000000000000000000000000000000000000000,0x89.0xc2132d05d31c914a87c6611c10748aeb04b58e8f,0x89.0x3c499c542cef5e3811e1192ce70d8cc03d5c3359,0x89.0x2791bca1f2de4661ed88a30c99a7a9449aa84174,0x89.0x1bfd67037b42cf73acf2047067bd4f2c47d9bfd6',
    status: FeatureFlagStatus.Active,
  },

  perpsPerpGtmOnboardingModalEnabled: {
    name: 'perpsPerpGtmOnboardingModalEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '0.0.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  perpsPerpTradingEnabled: {
    name: 'perpsPerpTradingEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '7.56.2',
    },
    status: FeatureFlagStatus.Active,
  },

  perpsPerpTradingGeoBlockedCountries: {
    name: 'perpsPerpTradingGeoBlockedCountries',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      blockedRegions: ['BE', 'US', 'CA-ON', 'GB'],
    },
    status: FeatureFlagStatus.Active,
  },

  perpsPerpTradingGeoBlockedCountriesV2: {
    name: 'perpsPerpTradingGeoBlockedCountriesV2',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      blockedRegions: ['BE', 'US', 'CA-ON', 'GB', 'CU', 'IR', 'KP', 'SY'],
    },
    status: FeatureFlagStatus.Active,
  },

  perpsPerpTradingServiceInterruptionBannerEnabled: {
    name: 'perpsPerpTradingServiceInterruptionBannerEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  perpsTradeWithAnyTokenIsEnabled: {
    name: 'perpsTradeWithAnyTokenIsEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '7.66.0',
    },
    status: FeatureFlagStatus.Active,
  },

  platformNewLinkHandlerActions: {
    name: 'platformNewLinkHandlerActions',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      home: false,
    },
    status: FeatureFlagStatus.Active,
  },

  platformNewLinkHandlerSystem: {
    name: 'platformNewLinkHandlerSystem',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  predictFakOrders: {
    name: 'predictFakOrders',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '7.68.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  predictFeeCollection: {
    name: 'predictFeeCollection',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      waiveList: [],
      collector: '0xe19b9720890539ac74AC32290626d2BA00E2e5a8',
      enabled: true,
      executors: [
        '0x100c7b833bbd604a77890783439bbb9d65e31de7',
        '0xf272fc093c35357fb7ce131c410fd43ed28e8e57',
        '0xf4d1a2a32c0fd75c0dde90c11980763d477c1d6e',
        '0xf013f2788203ce23a05aea279ea19f8e7d062dc8',
        '0x228f39a22d48b8410c6e7bdc426f6260a17ab70a',
      ],
      metamaskFee: 0.03,
      permit2Enabled: true,
      providerFee: 0.01,
    },
    status: FeatureFlagStatus.Active,
  },

  predictGtmOnboardingModalEnabled: {
    name: 'predictGtmOnboardingModalEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  predictHomeFeaturedVariant: {
    name: 'predictHomeFeaturedVariant',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '7.65.0',
      variant: 'list',
    },
    status: FeatureFlagStatus.Active,
  },

  predictHotTab: {
    name: 'predictHotTab',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  predictLiveSports: {
    name: 'predictLiveSports',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '7.79.0': {
          enabled: true,
          leagues: [
            'nfl',
            'nba',
            'wnba',
            'mlb',
            'nhl',
            'ucl',
            'fif',
            'lal',
            'uef',
            'bra2',
            'tur',
            'col1',
            'mls',
            'mex',
            'bun',
            'chi',
            'epl',
            'cze1',
            'j1100',
            'j2100',
            'fl1',
            'nor',
            'aus',
            'den',
            'sea',
            'kor',
            'ere',
            'spl',
            'bra',
            'por',
            'chi1',
            'per1',
            'lib',
            'cdr',
            'sud',
            'egy1',
            'uel',
            'rou1',
            'col',
            'bol1',
            'itc',
            'dfb',
            'cde',
            'fifwc',
            'atp',
            'wta',
            'itf',
          ],
        },
        '8.4.0': {
          enabled: true,
          leagues: [
            'nfl',
            'nba',
            'wnba',
            'mlb',
            'nhl',
            'ucl',
            'fif',
            'lal',
            'uef',
            'bra2',
            'tur',
            'col1',
            'mls',
            'mex',
            'bun',
            'chi',
            'epl',
            'cze1',
            'j1100',
            'j2100',
            'fl1',
            'nor',
            'aus',
            'den',
            'sea',
            'kor',
            'ere',
            'spl',
            'bra',
            'por',
            'chi1',
            'per1',
            'lib',
            'cdr',
            'sud',
            'egy1',
            'uel',
            'rou1',
            'col',
            'bol1',
            'itc',
            'dfb',
            'cde',
            'fifwc',
            'atp',
            'wta',
            'itf',
            'cs2',
            'lol',
            'dota2',
            'val',
            'r6siege',
          ],
        },
        '7.67.0': {
          enabled: true,
          leagues: ['nfl'],
        },
        '7.70.0': {
          enabled: true,
          leagues: ['nfl', 'nba'],
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  predictMarketHighlights: {
    name: 'predictMarketHighlights',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      highlights: [
        {
          category: 'crypto',
          series: ['10114'],
        },
        {
          category: 'trending',
          series: ['10684'],
        },
      ],
      minimumVersion: '7.81.0',
    },
    status: FeatureFlagStatus.Active,
  },

  predictTradingEnabled: {
    name: 'predictTradingEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '7.60.0',
    },
    status: FeatureFlagStatus.Active,
  },

  predictWithAnyToken: {
    name: 'predictWithAnyToken',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.3.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  productSafetyDappScanning: {
    name: 'productSafetyDappScanning',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  rampsUnifiedBuyV1: {
    name: 'rampsUnifiedBuyV1',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      active: true,
      minimumVersion: '7.61.0',
    },
    status: FeatureFlagStatus.Active,
  },

  rampsUnifiedBuyV2: {
    name: 'rampsUnifiedBuyV2',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '7.74.0',
    },
    status: FeatureFlagStatus.Active,
  },

  rewardsReferralCodeEnabled: {
    name: 'rewardsReferralCodeEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '0.0.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  rewardsReferralEnabled: {
    name: 'rewardsReferralEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  rwaTokensEnabled: {
    name: 'rwaTokensEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  sendRedesign: {
    name: 'sendRedesign',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  smartTransactionsNetworks: {
    name: 'smartTransactionsNetworks',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      '0xe708': {
        gaslessBridgeWith7702Enabled: false,
        mobileActive: true,
        mobileActiveAndroid: true,
        mobileActiveIOS: true,
        sentinelUrl: 'https://tx-sentinel-linea-mainnet.api.cx.metamask.io',
      },
      '0xa': {
        sentinelUrl: 'https://tx-sentinel-optimism-mainnet.api.cx.metamask.io',
      },
      '0x1237': {
        gaslessBridgeWith7702Enabled: true,
        mobileActive: true,
        mobileActiveAndroid: true,
        mobileActiveIOS: true,
        sentinelUrl: 'https://tx-sentinel-robinhood-mainnet.api.cx.metamask.io',
      },
      '0x2105': {
        sentinelUrl: 'https://tx-sentinel-base-mainnet.api.cx.metamask.io',
        gaslessBridgeWith7702Enabled: true,
        mobileActive: true,
        mobileActiveAndroid: true,
        mobileActiveIOS: true,
      },
      '0x531': {
        sentinelUrl: 'https://tx-sentinel-sei-mainnet.api.cx.metamask.io',
      },
      '0x89': {
        mobileActive: true,
        mobileActiveAndroid: true,
        mobileActiveIOS: true,
        sentinelUrl: 'https://tx-sentinel-polygon-mainnet.api.cx.metamask.io',
        gaslessBridgeWith7702Enabled: true,
      },
      '0x1': {
        maxDeadline: 160,
        mobileActive: true,
        mobileActiveAndroid: true,
        mobileActiveIOS: true,
        sentinelUrl: 'https://tx-sentinel-ethereum-mainnet.api.cx.metamask.io',
        expectedDeadline: 45,
        gaslessBridgeWith7702Enabled: false,
      },
      '0x8f': {
        sentinelUrl: 'https://tx-sentinel-monad-mainnet.api.cx.metamask.io',
        gaslessBridgeWith7702Enabled: true,
      },
      '0x38': {
        mobileActiveIOS: true,
        sentinelUrl: 'https://tx-sentinel-bsc-mainnet.api.cx.metamask.io',
        gaslessBridgeWith7702Enabled: false,
        mobileActive: true,
        mobileActiveAndroid: true,
      },
      '0x144': {
        sentinelUrl: 'https://tx-sentinel-zksync-mainnet.api.cx.metamask.io',
      },
      '0xa86a': {
        sentinelUrl: 'https://tx-sentinel-avalanche-mainnet.api.cx.metamask.io',
      },
      default: {
        mobileActiveAndroid: false,
        mobileActiveIOS: false,
        mobileReturnTxHashAsap: true,
        batchStatusPollingInterval: 1000,
        expectedDeadline: 45,
        gaslessBridgeWith7702Enabled: false,
        maxDeadline: 150,
        mobileActive: false,
      },
      '0xa4b1': {
        gaslessBridgeWith7702Enabled: true,
        mobileActive: true,
        mobileActiveAndroid: true,
        mobileActiveIOS: true,
        sentinelUrl: 'https://tx-sentinel-arbitrum-mainnet.api.cx.metamask.io',
      },
    },
    status: FeatureFlagStatus.Active,
  },

  solanaOnboardingModal: {
    name: 'solanaOnboardingModal',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  solanaTestnetsEnabled: {
    name: 'solanaTestnetsEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  swapsSWAPS4135AbtestNumpadQuickAmounts: {
    name: 'swapsSWAPS4135AbtestNumpadQuickAmounts',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [],
    status: FeatureFlagStatus.Active,
  },

  swapsTrendingTokens: {
    name: 'swapsTrendingTokens',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  tokenDetailsV2: {
    name: 'tokenDetailsV2',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  tokenDetailsV2AbTest: {
    name: 'tokenDetailsV2AbTest',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        value: {
          minimumVersion: '7.69.0',
          variant: 'control',
        },
        name: 'Control is ON',
        scope: {
          value: 0,
          type: 'threshold',
        },
      },
      {
        name: 'Control is OFF',
        scope: {
          value: 1,
          type: 'threshold',
        },
        value: {
          minimumVersion: '7.69.0',
          variant: 'treatment',
        },
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  tokenDetailsV2ButtonLayout: {
    name: 'tokenDetailsV2ButtonLayout',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '7.67.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  tokenDiscoveryBrowserEnabled: {
    name: 'tokenDiscoveryBrowserEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  tokenSearchDiscoveryEnabled: {
    name: 'tokenSearchDiscoveryEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  trendingTokens: {
    name: 'trendingTokens',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        scope: {
          value: 1,
          type: 'threshold',
        },
        value: {
          minimumVersion: '7.63.0',
          enabled: true,
        },
        name: 'feature is ON',
      },
      {
        scope: {
          type: 'threshold',
          value: 0,
        },
        value: {
          enabled: false,
          minimumVersion: '7.63.0',
        },
        name: 'feature is OFF',
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  tronAccounts: {
    name: 'tronAccounts',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '7.61.6',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  tronClaimUnstakedTrxButtonEnabled: {
    name: 'tronClaimUnstakedTrxButtonEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  tronStaking: {
    name: 'tronStaking',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  trxStakingEnabled: {
    name: 'trxStakingEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '7.61.6',
    },
    status: FeatureFlagStatus.Active,
  },

  walletFrameworkRpcFailoverEnabled: {
    name: 'walletFrameworkRpcFailoverEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },
  ASSETS3831TestFeatureFlagPermissions: {
    name: 'ASSETS3831TestFeatureFlagPermissions',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  ASSETS4098ShowRobinhoodRwa: {
    name: 'ASSETS4098ShowRobinhoodRwa',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  addDeviceSyncEnabled: {
    name: 'addDeviceSyncEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  agentic_cli_notifications_enabled: {
    name: 'agentic_cli_notifications_enabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  aiSocialCommentTranslation: {
    name: 'aiSocialCommentTranslation',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.21.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  aiSocialAusCacheRefreshEnabled: {
    name: 'aiSocialAusCacheRefreshEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '8.6.0',
    },
    status: FeatureFlagStatus.Active,
  },

  aiSocialFeedEnabled: {
    name: 'aiSocialFeedEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.3.0',
    },
    status: FeatureFlagStatus.Active,
  },

  aiSocialGifApi: {
    name: 'aiSocialGifApi',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.21.0',
    },
    status: FeatureFlagStatus.Active,
  },

  aiSocialLeaderboardPerpsEnabled: {
    name: 'aiSocialLeaderboardPerpsEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.1.0',
    },
    status: FeatureFlagStatus.Active,
  },

  aiSocialPositionShareCardEnabled: {
    name: 'aiSocialPositionShareCardEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '8.20.0',
    },
    status: FeatureFlagStatus.Active,
  },

  aiSocialPostAppealEnabled: {
    name: 'aiSocialPostAppealEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.23.0',
    },
    status: FeatureFlagStatus.Active,
  },

  assetsAccountsApiV6: {
    name: 'assetsAccountsApiV6',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.15.0': [
          {
            value: true,
            name: 'feature is ON',
            scope: {
              type: 'threshold',
              value: 1,
            },
          },
          {
            scope: {
              type: 'threshold',
              value: 1,
            },
            value: false,
            name: 'feature is OFF',
          },
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  assetsGlobalWatchlistV1: {
    name: 'assetsGlobalWatchlistV1',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.9.0',
    },
    status: FeatureFlagStatus.Active,
  },

  assetsMemeCoinView: {
    name: 'assetsMemeCoinView',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  assetsMemecoinTdpV1: {
    name: 'assetsMemecoinTdpV1',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.17.0': [
          {
            thresholdName: 'feature is OFF',
            thresholdVersion: 2,
            value: {
              enabled: false,
            },
            scope: {
              value: 0,
              type: 'threshold',
            },
          },
          {
            scope: {
              type: 'threshold',
              value: 1,
            },
            thresholdName: 'feature is ON',
            thresholdVersion: 2,
            value: {
              tokenApiBaseUrl: 'https://token.api.cx.metamask.io',
              enabled: true,
              priceApiBaseUrl: 'https://price.api.cx.metamask.io',
              tabConfigOrder: ['feed', 'holders', 'overview', 'security'],
            },
          },
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  assetsASSETS3205AbtestAmbientPriceColor: {
    name: 'assetsASSETS3205AbtestAmbientPriceColor',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        scope: {
          type: 'percentage_rollout',
          value: 0.5,
        },
        name: 'control',
      },
      {
        name: 'treatment',
        scope: {
          type: 'percentage_rollout',
          value: 1,
        },
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  assetsASSETS3380AbtestExploreQuickBuy: {
    name: 'assetsASSETS3380AbtestExploreQuickBuy',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        name: 'control',
        scope: {
          type: 'percentage_rollout',
          value: 1,
        },
      },
      {
        name: 'treatment',
        scope: {
          type: 'percentage_rollout',
          value: 0,
        },
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  assetsUnifiedWatchlistV1: {
    name: 'assetsUnifiedWatchlistV1',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.24.0': [
          {
            scope: {
              type: 'percentage_rollout',
              value: 0,
            },
            thresholdVersion: 3,
            value: {
              enabled: false,
              minimumVersion: '8.24.0',
            },
            name: 'control',
          },
          {
            value: {
              enabled: true,
              minimumVersion: '8.24.0',
            },
            name: 'treatment',
            scope: {
              type: 'percentage_rollout',
              value: 1,
            },
            thresholdVersion: 3,
          },
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  batchSell: {
    name: 'batchSell',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '7.82.0': {
          enabled: true,
        },
        '7.81.0': {
          enabled: false,
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  brazeBannerHomeMinVersion: {
    name: 'brazeBannerHomeMinVersion',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.6.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  brazeEventBlocklist: {
    name: 'brazeEventBlocklist',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      blockedEvents: [],
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  bridgeQuoteStatusManager: {
    name: 'bridgeQuoteStatusManager',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.2.0': {
          enabled: true,
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  cardArrivalAnimationEnabled: {
    name: 'cardArrivalAnimationEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  cardBaanxPasswordlessLogin: {
    name: 'cardBaanxPasswordlessLogin',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.21.0',
    },
    status: FeatureFlagStatus.Active,
  },

  cardBaanxProvisioning: {
    name: 'cardBaanxProvisioning',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      countries: {
        US: {
          android: {
            google_wallet: {
              enabled: true,
              minimumVersion: '7.73.0',
            },
          },
          eligibility: {
            cardProcessors: ['galileo'],
          },
          enabled: true,
          ios: {
            apple_wallet: {
              enabled: true,
              minimumVersion: '7.74.0',
            },
          },
        },
      },
      enabled: true,
      minimumVersion: '7.74.0',
    },
    status: FeatureFlagStatus.Active,
  },

  cardExperimentalSwitch2: {
    name: 'cardExperimentalSwitch2',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '7.58.1',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  cardFiatCreditFeature: {
    name: 'cardFiatCreditFeature',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  cardForgotPasswordFeature: {
    name: 'cardForgotPasswordFeature',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.0.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  cardImmersve: {
    name: 'cardImmersve',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        thresholdVersion: 1,
        value: {
          minimumVersion: '8.13.0',
          enabled: true,
        },
        scope: {
          type: 'threshold',
          value: 1,
        },
        thresholdName: 'enabled',
      },
      {
        scope: {
          value: 1,
          type: 'threshold',
        },
        thresholdName: 'disabled',
        thresholdVersion: 1,
        value: {
          enabled: false,
          minimumVersion: '0.0.0',
        },
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  cardImmersveChains: {
    name: 'cardImmersveChains',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      'eip155:143': {
        tokens: {
          'eip155:143/erc20:0x1C8a336051D2024E318A229d01F9F6CF96efD316': {
            symbol: 'vmUSD',
            decimals: 6,
          },
        },
        fallbackRpcUrl: 'https://rpc.monad.xyz',
        network: 'monad-mainnet',
      },
      'eip155:421614': {
        fallbackRpcUrl: 'https://sepolia-rollup.arbitrum.io/rpc',
        network: 'arbitrum-sepolia',
        tokens: {
          'eip155:421614/erc20:0x75faf114eafb1BDbe2F0316DF893fd58CE46AA4d': {
            symbol: 'USDC',
            decimals: 6,
          },
        },
      },
      'eip155:8453': {
        network: 'base-mainnet',
        tokens: {
          'eip155:8453/erc20:0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913': {
            decimals: 6,
            symbol: 'USDC',
          },
        },
        fallbackRpcUrl: 'https://mainnet.base.org',
      },
      'eip155:84532': {
        fallbackRpcUrl: 'https://sepolia.base.org',
        network: 'base-sepolia',
        tokens: {
          'eip155:84532/erc20:0x036CbD53842c5426634e7929541eC2318f3dCF7e': {
            decimals: 6,
            symbol: 'USDC',
          },
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  cardImmersveConfig: {
    name: 'cardImmersveConfig',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      fundingChannels: {
        moneyAccount: {
          fundingChannelId: 'd32fbc3527bc048e7de9e9fdc68c1966',
          source: 'moneyAccount',
          spenderAddress: '0xBcD8FAeD3A67d72Ac7697D227582A6198B968964',
          assetId:
            'eip155:143/erc20:0x1C8a336051D2024E318A229d01F9F6CF96efD316',
        },
        usdcBase: {
          source: 'wallet',
          spenderAddress: '0x97B6c98B9f9c83A2EE2f0687a0e10ad908810dFE',
          assetId:
            'eip155:8453/erc20:0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
          fundingChannelId: '4daa0338e2992360c5cb5659d13af1b1',
        },
      },
      network: 'base-mainnet',
      partnerAccountId: '3c4deee311f7636ad291a50ed8f75210',
      spenderAddress: '0x97B6c98B9f9c83A2EE2f0687a0e10ad908810dFE',
      apiBaseUrl: 'https://api.immersve.com',
      cardProgramId: '836aae2080a211f1b5a601a9d64744df',
      clientApplicationId: '4f6bf010115e7169891340d78c5290d9',
      fundingChannelId: '4daa0338e2992360c5cb5659d13af1b1',
    },
    status: FeatureFlagStatus.Active,
  },

  cardImmersveCountries: {
    name: 'cardImmersveCountries',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      TH: {
        fundingChannel: 'moneyAccount',
        minimumVersion: '8.21.0',
      },
      VN: {
        fundingChannel: 'moneyAccount',
        minimumVersion: '8.21.0',
      },
      GB: {
        fundingChannel: 'usdcBase',
        minimumVersion: '8.15.0',
      },
      JP: {
        fundingChannel: 'moneyAccount',
        minimumVersion: '8.21.0',
      },
      NZ: {
        fundingChannel: 'moneyAccount',
        minimumVersion: '8.21.0',
      },
    },
    status: FeatureFlagStatus.Active,
  },

  cardImmersveMfa: {
    name: 'cardImmersveMfa',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  cardImmersveProvisioning: {
    name: 'cardImmersveProvisioning',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.20.0',
      countries: {
        GB: {
          enabled: true,
          ios: {
            apple_wallet: {
              enabled: true,
              minimumVersion: '8.15.0',
            },
          },
        },
        JP: {
          enabled: true,
          ios: {
            apple_wallet: {
              minimumVersion: '8.21.0',
              enabled: true,
            },
          },
        },
        NZ: {
          enabled: true,
          ios: {
            apple_wallet: {
              minimumVersion: '8.21.0',
              enabled: true,
            },
          },
        },
        US: {
          enabled: true,
          ios: {
            apple_wallet: {
              minimumVersion: '8.21.0',
              enabled: true,
            },
          },
        },
        VN: {
          enabled: true,
          ios: {
            apple_wallet: {
              minimumVersion: '8.21.0',
              enabled: true,
            },
          },
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  cardIntercomSupport: {
    name: 'cardIntercomSupport',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.13.0',
    },
    status: FeatureFlagStatus.Active,
  },

  cardLinkApi: {
    name: 'cardLinkApi',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.21.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  cardTransactionHistory: {
    name: 'cardTransactionHistory',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.9.0',
    },
    status: FeatureFlagStatus.Active,
  },

  cardUsMigration: {
    name: 'cardUsMigration',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      startDate: '2026-12-01T00:00:00.000Z',
      enabled: true,
      endDate: '2026-12-17T00:00:00.000Z',
      minimumVersion: '8.25.0',
    },
    status: FeatureFlagStatus.Active,
  },

  cardCARD338AbtestAttentionBadge: {
    name: 'cardCARD338AbtestAttentionBadge',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        scope: {
          type: 'percentage_rollout',
          value: 0.5,
        },
        name: 'control',
      },
      {
        name: 'withBadge',
        scope: {
          value: 1,
          type: 'percentage_rollout',
        },
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  cardUkMigration: {
    name: 'cardUkMigration',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      startDate: '2026-09-28T00:00:00.000Z',
      enabled: true,
      endDate: '2026-12-29T23:59:59.999Z',
      minimumVersion: '8.13.0',
    },
    status: FeatureFlagStatus.Active,
  },

  cardUkMigrationSignInRouting: {
    name: 'cardUkMigrationSignInRouting',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  chartsServerMigration: {
    name: 'chartsServerMigration',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '8.23.0',
    },
    status: FeatureFlagStatus.Active,
  },

  collectiblesEnabled: {
    name: 'collectiblesEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '8.23.0',
    },
    status: FeatureFlagStatus.Active,
  },

  configRegistryApiEnabled: {
    name: 'configRegistryApiEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  confirmationsCONF1775AbtestMoneyAccountDepositPrefill: {
    name: 'confirmationsCONF1775AbtestMoneyAccountDepositPrefill',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        name: 'control',
        scope: {
          type: 'percentage_rollout',
          value: 0,
        },
      },
      {
        scope: {
          type: 'percentage_rollout',
          value: 1,
        },
        name: 'treatment',
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  confirmations_pay_extended: {
    name: 'confirmations_pay_extended',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.8.0': {
          payStrategies: {
            relay: {
              gaslessEnabled: true,
              validationEnabled: {
                transactionTypes: {},
                default: true,
              },
            },
          },
          defaultPaySelectedSection: {
            predictWithdraw: 'money-account',
            perpsWithdraw: 'money-account',
          },
          depositLimit: {
            moneyAccountDeposit: 500000,
          },
          enableDepositWalletWithdraw: true,
          enableMoneyAccountTransactions: {
            perpsWithdraw: true,
            predictDeposit: true,
            predictWithdraw: true,
            perpsDeposit: true,
          },
          excludeChainIdsFromInfura: ['0x8f'],
        },
        '8.9.0': {
          prefilledAmount: {
            default: {
              enabled: false,
            },
            overrides: {
              moneyAccountDeposit: {
                enabled: true,
              },
            },
          },
          defaultPaySelectedSection: {
            perpsWithdraw: 'money-account',
            predictWithdraw: 'money-account',
          },
          depositLimit: {
            moneyAccountDeposit: 500000,
          },
          enableDepositWalletWithdraw: true,
          enableMoneyAccountTransactions: {
            predictWithdraw: true,
            perpsDeposit: true,
            perpsWithdraw: true,
            predictDeposit: true,
          },
          excludeChainIdsFromInfura: ['0x8f'],
          payStrategies: {
            relay: {
              gaslessEnabled: true,
              validationEnabled: {
                transactionTypes: {},
                default: true,
              },
              atomicMaxEnabled: {
                default: false,
                transactionTypes: {
                  moneyAccountDeposit: true,
                },
              },
            },
          },
        },
        '7.77.0': {
          payStrategies: {
            relay: {
              gaslessEnabled: true,
            },
          },
          enableDepositWalletWithdraw: true,
        },
        '8.16.0': {
          excludeChainIdsFromInfura: ['0x8f'],
          maxBalanceRefreshInterval: {
            perpsWithdraw: 7000,
          },
          payStrategies: {
            relay: {
              atomicMaxEnabled: {
                default: false,
                transactionTypes: {
                  moneyAccountDeposit: true,
                },
              },
              gaslessEnabled: true,
              validationEnabled: {
                default: true,
                transactionTypes: {},
              },
            },
          },
          prefilledAmount: {
            default: {
              enabled: false,
            },
            overrides: {
              predictDeposit: {
                enabled: true,
              },
              moneyAccountDeposit: {
                enabled: true,
              },
              perpsDeposit: {
                enabled: true,
              },
            },
          },
          defaultPaySelectedSection: {
            perpsWithdraw: 'money-account',
            predictWithdraw: 'money-account',
          },
          depositLimit: {
            moneyAccountDeposit: 500000,
          },
          enableDepositWalletWithdraw: true,
          enableMoneyAccountTransactions: {
            perpsWithdraw: true,
            predictDeposit: true,
            predictDepositAndOrder: true,
            predictWithdraw: true,
            perpsDeposit: true,
            perpsDepositAndOrder: true,
          },
        },
        '0.0.0': {
          payStrategies: {
            relay: {
              gaslessEnabled: true,
            },
          },
          enableDepositWalletWithdraw: false,
        },
        '8.0.0': {
          enableDepositWalletWithdraw: true,
          enableMoneyAccountTransactions: {
            perpsDeposit: true,
            perpsWithdraw: false,
            predictDeposit: true,
            predictWithdraw: false,
          },
          excludeChainIdsFromInfura: ['0x8f'],
          payStrategies: {
            relay: {
              gaslessEnabled: true,
            },
          },
          depositLimit: {
            moneyAccountDeposit: 500000,
          },
        },
        '8.13.0': {
          enableMoneyAccountTransactions: {
            perpsWithdraw: true,
            predictDeposit: true,
            predictDepositAndOrder: true,
            predictWithdraw: true,
            perpsDeposit: true,
            perpsDepositAndOrder: false,
          },
          excludeChainIdsFromInfura: ['0x8f'],
          payStrategies: {
            relay: {
              atomicMaxEnabled: {
                transactionTypes: {
                  moneyAccountDeposit: true,
                },
                default: false,
              },
              gaslessEnabled: true,
              validationEnabled: {
                default: true,
                transactionTypes: {},
              },
            },
          },
          prefilledAmount: {
            default: {
              enabled: false,
            },
            overrides: {
              moneyAccountDeposit: {
                enabled: true,
              },
            },
          },
          defaultPaySelectedSection: {
            perpsWithdraw: 'money-account',
            predictWithdraw: 'money-account',
          },
          depositLimit: {
            moneyAccountDeposit: 500000,
          },
          enableDepositWalletWithdraw: true,
        },
        '8.15.0': {
          maxBalanceRefreshInterval: {
            perpsWithdraw: 7000,
          },
          payStrategies: {
            relay: {
              gaslessEnabled: true,
              validationEnabled: {
                default: true,
                transactionTypes: {},
              },
              atomicMaxEnabled: {
                transactionTypes: {
                  moneyAccountDeposit: true,
                },
                default: false,
              },
            },
          },
          prefilledAmount: {
            default: {
              enabled: false,
            },
            overrides: {
              moneyAccountDeposit: {
                enabled: true,
              },
            },
          },
          defaultPaySelectedSection: {
            perpsWithdraw: 'money-account',
            predictWithdraw: 'money-account',
          },
          depositLimit: {
            moneyAccountDeposit: 500000,
          },
          enableDepositWalletWithdraw: true,
          enableMoneyAccountTransactions: {
            predictDeposit: true,
            predictDepositAndOrder: true,
            predictWithdraw: true,
            perpsDeposit: true,
            perpsDepositAndOrder: true,
            perpsWithdraw: true,
          },
          excludeChainIdsFromInfura: ['0x8f'],
        },
        '8.7.0': {
          depositLimit: {
            moneyAccountDeposit: 500000,
          },
          enableDepositWalletWithdraw: true,
          enableMoneyAccountTransactions: {
            predictWithdraw: true,
            perpsDeposit: true,
            perpsWithdraw: true,
            predictDeposit: true,
          },
          excludeChainIdsFromInfura: ['0x8f'],
          payStrategies: {
            relay: {
              gaslessEnabled: true,
            },
          },
          defaultPaySelectedSection: {
            predictWithdraw: 'money-account',
            perpsWithdraw: 'money-account',
          },
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  confirmations_pay_fiat: {
    name: 'confirmations_pay_fiat',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.0.0': {
          feeReserveMultiplier: 1.2,
          maxRateDriftPercent: 10,
          orderPollTimeoutMs: 600000,
          assetPerTransactionType: {
            moneyAccountDeposit: {
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0x1',
            },
            perpsDeposit: {
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0xa4b1',
            },
            predictDeposit: {
              address: '0x0000000000000000000000000000000000001010',
              chainId: '0x89',
            },
          },
          directMoneyMusdEnabled: true,
          enabledTransactionTypes: ['moneyAccountDeposit'],
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  confirmations_pay_hardware: {
    name: 'confirmations_pay_hardware',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.14.0': {
          default: {
            enabled: false,
          },
        },
        '8.16.0': {
          default: {
            enabled: false,
          },
          overrides: {
            moneyAccountDeposit: {
              enabled: true,
            },
          },
        },
        '8.13.0': {
          default: {
            enabled: false,
          },
          overrides: {
            moneyAccountDeposit: {
              enabled: true,
            },
          },
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  confirmations_pay_server: {
    name: 'confirmations_pay_server',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  confirmations_relay_fixed_spread: {
    name: 'confirmations_relay_fixed_spread',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      routes: [
        ['monad', 'musd', 'monad', 'musd'],
        ['monad', 'monad_usdc', 'monad', 'musd'],
        ['arbitrum', 'arbitrum_usdc', 'monad', 'musd'],
        ['arbitrum', 'arbitrum_ausdcn', 'monad', 'musd'],
        ['base', 'base_usdc', 'monad', 'musd'],
        ['base', 'base_ausdc', 'monad', 'musd'],
        ['bsc', 'bsc_usdc', 'monad', 'musd'],
        ['bsc', 'bsc_ausdc', 'monad', 'musd'],
        ['eth', 'eth_usdc', 'monad', 'musd'],
        ['eth', 'eth_ausdc', 'monad', 'musd'],
        ['eth', 'eth_dai', 'monad', 'musd'],
        ['eth', 'eth_adai', 'monad', 'musd'],
        ['eth', 'musd', 'monad', 'musd'],
        ['linea', 'musd', 'monad', 'musd'],
        ['monad', 'musd', 'hyperliquid', 'hypercore_usdc'],
        ['polygon', 'pusd', 'monad', 'musd'],
        ['monad', 'musd', 'polygon', 'pusd'],
      ],
      tokens: {
        musd: '0xaca92e438df0b2401ff60da7e4337b687a2435da',
        bsc_ausdc: '0x00901a076785e0906d1028c7d6372d247bec7d61',
        base_ausdc: '0x4e65fe4dba92790696d040ac24aa414708f5c0ab',
        eth_adai: '0x018008bfb33d285247a21d44e50697654f754e63',
        base_usdc: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
        eth_usdt: '0xdac17f958d2ee523a2206206994597c13d831ec7',
        arbitrum_usdc: '0xaf88d065e77c8cc2239327c5edb3a432268e5831',
        eth_ausdt: '0x23878914efe38d27c4d67ab83ed1b93a74d4086a',
        hypercore_usdc: '0x00000000000000000000000000000000',
        bsc_usdc: '0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d',
        pusd: '0xc011a7e12a19f7b1f670d46f03b03f3342e82dfb',
        bsc_ausdt: '0xa9251ca9de909cb71783723713b21e4233fbf1b1',
        arbitrum_ausdcn: '0x724dc807b04555b71ed48a6896b6f41593b8c637',
        monad_usdc: '0x754704bc059f8c67012fed69bc8a327a5aafb603',
        eth_usdc: '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',
        eth_dai: '0x6b175474e89094c44da98b954eedeac495271d0f',
        bsc_usdt: '0x55d398326f99059ff775485246999027b3197955',
        eth_ausdc: '0x98c23e9d8f34fefb1b7bd6a91b7ff122f4e16f5c',
      },
      chains: {
        eth: '0x1',
        hyperliquid: '0x539',
        linea: '0xe708',
        monad: '0x8f',
        polygon: '0x89',
        arbitrum: '0xa4b1',
        base: '0x2105',
        bsc: '0x38',
      },
    },
    status: FeatureFlagStatus.Active,
  },

  coreMCU589AbtestHubPageDiscoveryTabs: {
    name: 'coreMCU589AbtestHubPageDiscoveryTabs',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  coreMCU747AbtestPredictPositionsEmptyState: {
    name: 'coreMCU747AbtestPredictPositionsEmptyState',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        scope: {
          type: 'percentage_rollout',
          value: 0,
        },
        name: 'control',
      },
      {
        name: 'treatment',
        scope: {
          type: 'percentage_rollout',
          value: 1,
        },
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  crossmintApplePayCheckout: {
    name: 'crossmintApplePayCheckout',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.9.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  defiControllerV2: {
    name: 'defiControllerV2',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.12.0': [
          {
            thresholdVersion: 2,
            value: {
              enabled: false,
            },
            scope: {
              value: 0,
              type: 'threshold',
            },
            thresholdName: 'feature is OFF',
          },
          {
            scope: {
              type: 'threshold',
              value: 1,
            },
            thresholdName: 'feature is ON',
            thresholdVersion: 2,
            value: {
              maxAttempts: 5,
              pollInterval: 5000,
              enabled: true,
            },
          },
        ],
        '8.5.0': {
          enabled: false,
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  displayCardButton: {
    name: 'displayCardButton',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '7.64.1',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  earnExploreSectionEnabled: {
    name: 'earnExploreSectionEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.13.0',
    },
    status: FeatureFlagStatus.Active,
  },

  earnHomeSectionEnabled: {
    name: 'earnHomeSectionEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '0.0.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyAssetOverviewBalanceCtaEnabled: {
    name: 'earnMoneyAssetOverviewBalanceCtaEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.17.0',
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyAssetOverviewFooterCtaEnabled: {
    name: 'earnMoneyAssetOverviewFooterCtaEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.13.0',
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyCardEducationAnimationEnabled: {
    name: 'earnMoneyCardEducationAnimationEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '0.0.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyCardFlipAnimationEnabled: {
    name: 'earnMoneyCardFlipAnimationEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.13.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyCardTiltAnimationEnabled: {
    name: 'earnMoneyCardTiltAnimationEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '0.0.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyDepositBrazeCampaignEnabled: {
    name: 'earnMoneyDepositBrazeCampaignEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.18.0',
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyDepositCtaTokenAddresses: {
    name: 'earnMoneyDepositCtaTokenAddresses',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      '0x89': [
        '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359',
        '0xA4D94019934D8333Ef880ABFFbF2FDd611C762BD',
      ],
      '0x8f': [
        '0x754704Bc059F8C67012fEd69BC8A327a5aafb603',
        '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
      ],
      '0xa4b1': [
        '0xaf88d065e77c8cC2239327C5EDb3A432268e5831',
        '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9',
        '0xDA10009cBd5D07dd0CeCc66161FC93D7c9000da1',
        '0x625E7708f30cA75bfd92586e17077590C60eb4cD',
        '0x724dc807b04555b71ed48a6896b6f41593b8c637',
        '0x46850aD61C2B7d64d08c9C754F45254596696984',
      ],
      '0xe708': [
        '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
        '0x176211869cA2b568f2A7D4EE941E073a821EE1ff',
        '0xA219439258ca9da29E9Cc4cE5596924745e12B93',
        '0x4AF15ec2A0BD43Db75dd04E62FAA3B8EF36b00d5',
        '0x374D7860c4f2f604De0191298dD393703Cce84f3',
      ],
      '0x1': [
        '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
        '0xdAC17F958D2ee523a2206206994597C13D831ec7',
        '0x6B175474E89094C44Da98b954EedeAC495271d0F',
        '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
        '0x98C23E9d8f34FEFb1B7BD6a91B7FF122F4e16F5c',
        '0x23878914EFE38d27C4D67Ab83ed1b93A74D4086a',
        '0x018008bfb33d285247A21d44E50697654f754e63',
        '0x6c3ea9036406852006290770BEdFcAbA0e23A0e8',
      ],
      '0x2105': [
        '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
        '0xfde4C96c8593536E31F229EA8f37b2ADa2699bb2',
        '0x50c5725949A6F0c72E6C4a641F24049A917DB0Cb',
        '0x4e65fE4DbA92790696d040ac24Aa414708F5c0AB',
      ],
      '0x38': [
        '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
        '0x55d398326f99059fF775485246999027B3197955',
        '0x00901a076785e0906d1028c7d6372d247bec7d61',
        '0xa9251ca9DE909CB71783723713B21E4233fbf1B1',
      ],
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyDepositCtaTokens: {
    name: 'earnMoneyDepositCtaTokens',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      '0xa4b1': ['USDC', 'USDT', 'DAI', 'aUSDC', 'aUSDCN'],
      '0xe708': ['mUSD', 'USDC', 'USDT', 'DAI', 'aUSDC'],
      '0x1': ['USDC', 'USDT', 'DAI', 'mUSD', 'aUSDC', 'aUSDT', 'aDAI'],
      '0x2105': ['USDC', 'USDT', 'DAI', 'aUSDC'],
      '0x38': ['USDC', 'USDT', 'aUSDC', 'aUSDT'],
      '0x89': ['USDC', 'aUSDC'],
      '0x8f': ['USDC', 'mUSD'],
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyDepositMinAssetBalance: {
    name: 'earnMoneyDepositMinAssetBalance',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: 0.01,
    status: FeatureFlagStatus.Active,
  },

  earnMoneyDepositNoFeeTokens: {
    name: 'earnMoneyDepositNoFeeTokens',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      '0xa4b1': ['USDC'],
      '0x1': ['USDC', 'USDT', 'DAI', 'aUSDC', 'aUSDT', 'aDAI'],
      '0x2105': ['USDC'],
      '0x38': ['USDC', 'USDT'],
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyEarnBannerEnabled: {
    name: 'earnMoneyEarnBannerEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.4.0',
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyEarnBannerTokens: {
    name: 'earnMoneyEarnBannerTokens',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      '0x2105': ['USDC', 'USDT', 'DAI', 'aUSDC'],
      '0x38': ['USDC', 'USDT', 'aUSDC', 'aUSDT'],
      '0x89': ['USDC', 'aUSDC'],
      '0x8f': ['USDC'],
      '0xa4b1': ['USDC', 'USDT', 'DAI', 'aUSDC', 'aUSDCN'],
      '0xe708': ['mUSD', 'USDC', 'USDT', 'DAI', 'aUSDC'],
      '0x1': ['USDC', 'USDT', 'DAI', 'mUSD', 'aUSDC', 'aUSDT', 'aDAI'],
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyEarningHistoryEnabled: {
    name: 'earnMoneyEarningHistoryEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyEarningSectionEnabled: {
    name: 'earnMoneyEarningSectionEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.6.0',
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyEarningsTabVisibility: {
    name: 'earnMoneyEarningsTabVisibility',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      standard: {
        allocation: true,
        apy: true,
        earnings: true,
      },
      premium: {
        allocation: false,
        apy: false,
        earnings: false,
      },
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyFirstTimeDepositAnimationEnabled: {
    name: 'earnMoneyFirstTimeDepositAnimationEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.0.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyHubEnabled: {
    name: 'earnMoneyHubEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyParallaxAnimationEnabled: {
    name: 'earnMoneyParallaxAnimationEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.7.0',
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyTokenListItemCtaEnabled: {
    name: 'earnMoneyTokenListItemCtaEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.4.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyVaultApyControl: {
    name: 'earnMoneyVaultApyControl',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      vaultApyFallback: 0.04,
    },
    status: FeatureFlagStatus.Active,
  },

  earnMusdBalanceChainIds: {
    name: 'earnMusdBalanceChainIds',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      chainIds: ['0x1', '0xe708', '0x8f'],
    },
    status: FeatureFlagStatus.Active,
  },

  earnTradeMenuRowRedesignEnabled: {
    name: 'earnTradeMenuRowRedesignEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.13.0',
    },
    status: FeatureFlagStatus.Active,
  },

  earnMUSD1278AbtestTokenDetailsFooterMoneyDepositButton: {
    name: 'earnMUSD1278AbtestTokenDetailsFooterMoneyDepositButton',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        thresholdVersion: 2,
        value: 'control',
        name: 'control',
        scope: {
          type: 'percentage_rollout',
          value: 0,
        },
        thresholdName: 'control',
      },
      {
        scope: {
          value: 1,
          type: 'percentage_rollout',
        },
        thresholdName: 'treatment',
        thresholdVersion: 2,
        value: 'treatment',
        name: 'treatment',
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  earnMUSD1442AbtestTokenDetailsBalanceMoneyDepositButton: {
    name: 'earnMUSD1442AbtestTokenDetailsBalanceMoneyDepositButton',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        scope: {
          value: 0,
          type: 'percentage_rollout',
        },
        thresholdName: 'control',
        thresholdVersion: 2,
        value: 'control',
        name: 'control',
      },
      {
        value: 'treatment',
        name: 'treatment',
        scope: {
          value: 1,
          type: 'percentage_rollout',
        },
        thresholdName: 'treatment',
        thresholdVersion: 2,
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  earnMUSD1516AbtestStablecoinTokenDetailsFooterMoneyDepositButton: {
    name: 'earnMUSD1516AbtestStablecoinTokenDetailsFooterMoneyDepositButton',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        thresholdVersion: 2,
        value: 'control',
        name: 'control',
        scope: {
          value: 1,
          type: 'percentage_rollout',
        },
        thresholdName: 'control',
      },
      {
        value: 'treatment',
        name: 'treatment',
        scope: {
          value: 0,
          type: 'percentage_rollout',
        },
        thresholdName: 'treatment',
        thresholdVersion: 2,
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  earnMoneyBalanceAnimationEnabled: {
    name: 'earnMoneyBalanceAnimationEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.14.0',
    },
    status: FeatureFlagStatus.Active,
  },

  enableFiatToggle: {
    name: 'enableFiatToggle',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  explorePageV2Enabled: {
    name: 'explorePageV2Enabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  exploreSearchV2: {
    name: 'exploreSearchV2',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '7.79.0',
    },
    status: FeatureFlagStatus.Active,
  },

  exploreBrandRefresh: {
    name: 'exploreBrandRefresh',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.20.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  exploreLaptopSearchApiRanking: {
    name: 'exploreLaptopSearchApiRanking',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  exploreSearchPromoteStocksExactTicker: {
    name: 'exploreSearchPromoteStocksExactTicker',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.22.0': [
          {
            thresholdName: 'control — 0%',
            thresholdVersion: 1,
            value: 'control',
            scope: {
              value: 1,
              type: 'threshold',
            },
          },
          {
            thresholdName: 'treatment — 100%',
            thresholdVersion: 1,
            value: 'treatment',
            scope: {
              type: 'threshold',
              value: 0,
            },
          },
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  exploreSectionsOrder: {
    name: 'exploreSectionsOrder',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      quickActions: ['tokens', 'perps', 'stocks', 'predictions', 'sites'],
      search: ['tokens', 'perps', 'stocks', 'predictions', 'sites'],
      home: ['predictions', 'tokens', 'perps', 'stocks', 'sites'],
    },
    status: FeatureFlagStatus.Active,
  },

  gachaEnabled: {
    name: 'gachaEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  glassHeaders: {
    name: 'glassHeaders',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.20.0',
    },
    status: FeatureFlagStatus.Active,
  },

  googleLoginIosUnsupportedBlockingEnabled: {
    name: 'googleLoginIosUnsupportedBlockingEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  hapticsKillSwitch: {
    name: 'hapticsKillSwitch',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  homeBrandRefreshSurfaces: {
    name: 'homeBrandRefreshSurfaces',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.20.0',
    },
    status: FeatureFlagStatus.Active,
  },

  homeInterimHeaderNavBar: {
    name: 'homeInterimHeaderNavBar',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.20.0',
    },
    status: FeatureFlagStatus.Active,
  },

  homeTMCU1103AbtestActionButtonsGrid: {
    name: 'homeTMCU1103AbtestActionButtonsGrid',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  homeTMCU1209AbtestHomepageBalanceBreakdown: {
    name: 'homeTMCU1209AbtestHomepageBalanceBreakdown',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  homeTMCU1209AbtestHomepageBalanceBreakdownV2: {
    name: 'homeTMCU1209AbtestHomepageBalanceBreakdownV2',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.18.0': [
          {
            name: 'control',
            scope: {
              type: 'percentage_rollout',
              value: 0,
            },
            thresholdVersion: 2,
          },
          {
            name: 'treatment',
            scope: {
              value: 1,
              type: 'percentage_rollout',
            },
            thresholdVersion: 2,
          },
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  homeTMCU1276AbtestHeaderNavBar: {
    name: 'homeTMCU1276AbtestHeaderNavBar',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  homeTMCU1384AbtestHomepageSearch: {
    name: 'homeTMCU1384AbtestHomepageSearch',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        scope: {
          type: 'percentage_rollout',
          value: 1,
        },
        name: 'control',
      },
      {
        scope: {
          value: 0,
          type: 'percentage_rollout',
        },
        name: 'treatment',
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  homeTMCU1939AbtestFundStepReceiveButton: {
    name: 'homeTMCU1939AbtestFundStepReceiveButton',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  homeTMCU1950AbtestHomeFundingList: {
    name: 'homeTMCU1950AbtestHomeFundingList',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        name: 'control',
        scope: {
          type: 'percentage_rollout',
          value: 0.5,
        },
      },
      {
        scope: {
          value: 1,
          type: 'percentage_rollout',
        },
        name: 'treatment',
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  homeTMCU470AbtestTrendingSections: {
    name: 'homeTMCU470AbtestTrendingSections',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  homeTMCU610AbtestWalletHomePostOnboardingSteps: {
    name: 'homeTMCU610AbtestWalletHomePostOnboardingSteps',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        scope: {
          type: 'percentage_rollout',
          value: 0,
        },
        name: 'control',
      },
      {
        name: 'postOnboardingSteps',
        scope: {
          type: 'percentage_rollout',
          value: 1,
        },
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  homeTMCU725AbtestHomepagePerpsPillsEmptyState: {
    name: 'homeTMCU725AbtestHomepagePerpsPillsEmptyState',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  homeTMCU828AbtestOnboardingChecklistStepper: {
    name: 'homeTMCU828AbtestOnboardingChecklistStepper',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  homeTMCU926AbtestDiscoveryPills: {
    name: 'homeTMCU926AbtestDiscoveryPills',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  immersveAppleWalletInAppProvisioningEnabled: {
    name: 'immersveAppleWalletInAppProvisioningEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '0.0.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  importSrpWordSuggestion: {
    name: 'importSrpWordSuggestion',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '7.61.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  isMoneyMfaEnabled: {
    name: 'isMoneyMfaEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  isMoneyMfaEnabledV2: {
    name: 'isMoneyMfaEnabledV2',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  ledgerDmk: {
    name: 'ledgerDmk',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      featureVersion: null,
      minimumVersion: null,
    },
    status: FeatureFlagStatus.Active,
  },

  mfaRecovery: {
    name: 'mfaRecovery',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '0.0.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  mfaUiKit: {
    name: 'mfaUiKit',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      methods: ['email_otp'],
      minimumVersion: '8.17.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  mobileQRUi: {
    name: 'mobileQRUi',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '8.24.0',
    },
    status: FeatureFlagStatus.Active,
  },

  mobileUxBftcOnsolidation: {
    name: 'mobileUxBftcOnsolidation',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.13.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  mobileUxAccountMenu: {
    name: 'mobileUxAccountMenu',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  mobileRegionFormatting: {
    name: 'mobileRegionFormatting',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.25.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  moneyAccountBalanceSource: {
    name: 'moneyAccountBalanceSource',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: 'rpc',
    status: FeatureFlagStatus.Active,
  },

  moneyAccountBalanceStaletime: {
    name: 'moneyAccountBalanceStaletime',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: 120000,
    status: FeatureFlagStatus.Active,
  },

  moneyAccountChompConfig: {
    name: 'moneyAccountChompConfig',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      baseUrl: 'https://chomp.api.cx.metamask.io',
    },
    status: FeatureFlagStatus.Active,
  },

  moneyAccountDebugEnabled: {
    name: 'moneyAccountDebugEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        value: {
          enabled: false,
          minimumVersion: '7.70.0',
        },
        metaMetricsIds: [],
        name: 'debug-users',
        scope: {
          type: 'threshold',
          value: 0,
        },
      },
      {
        value: {
          enabled: false,
          minimumVersion: '0.0.0',
        },
        name: 'everyone',
        scope: {
          value: 1,
          type: 'threshold',
        },
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  moneyAccountGeoBlockedCountries: {
    name: 'moneyAccountGeoBlockedCountries',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      blockedRegions: ['GB'],
    },
    status: FeatureFlagStatus.Active,
  },

  moneyAccountMoneySrpBackUpBannerEnabled: {
    name: 'moneyAccountMoneySrpBackUpBannerEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '0.0.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  moneyAccountPremiumVaultConfig: {
    name: 'moneyAccountPremiumVaultConfig',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      boringVault: '0x8b5bA7A24c30106F712217285Fc9702d6A0e0D1C',
      chainId: '0x8f',
      lensAddress: '0xC3A0cEA9d9BaeBEf0f2dC9bC68E3441f4944072a',
      tellerAddress: '0xa23847d0B4842caA2bAdAD8F082dD55C68007612',
      underlyingToken: '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
      accountantAddress: '0xaef3d339412F6b768ECd0C9666F8F023e7820067',
    },
    status: FeatureFlagStatus.Active,
  },

  moneyAccountVaultConfig: {
    name: 'moneyAccountVaultConfig',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      tellerAddress: '0xB30755C750E0A7E5BeD3dDAf0D9948Cf2b1CDc87',
      underlyingToken: '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
      accountantAddress: '0x98A45D90E81849a5743241d3ff765F9Fd788206a',
      boringVault: '0x1C8a336051D2024E318A229d01F9F6CF96efD316',
      chainId: '0x8f',
      lensAddress: '0xa3b5f71AB29BA99B9750327575Dcc456CadC550b',
    },
    status: FeatureFlagStatus.Active,
  },

  moneyAccountWithdrawalSlippageTolerance: {
    name: 'moneyAccountWithdrawalSlippageTolerance',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      slippageBps: 0,
    },
    status: FeatureFlagStatus.Active,
  },

  moneyActivityMockDataEnabled: {
    name: 'moneyActivityMockDataEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  moneyCardActivityCashbackMultisendContracts: {
    name: 'moneyCardActivityCashbackMultisendContracts',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      '0x9dd23A4a0845f10d65D293776B792af1131c7B30',
      '0xA90b298d05C2667dDC64e2A4e17111357c215dD2',
      '0x40A695A16C213afEf1c87Fd471Fb73157b948f3f',
      '0x144c1cE815Bd1Eb71678978fE8641cC4e3fd59e6',
      '0xC7f1b2228fbf28451c7bf791C4f610111f0f32cb',
    ],
    status: FeatureFlagStatus.Active,
  },

  moneyEnableActivityDetails: {
    name: 'moneyEnableActivityDetails',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  moneyEnableActivityDetailsBlockexplorerLink: {
    name: 'moneyEnableActivityDetailsBlockexplorerLink',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  moneyEnableCardActivityEnrichment: {
    name: 'moneyEnableCardActivityEnrichment',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.9.0',
    },
    status: FeatureFlagStatus.Active,
  },

  moneyEnableHistoricalVaultShareValuations: {
    name: 'moneyEnableHistoricalVaultShareValuations',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.19.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  moneyEnableOnboardingStepperAnimation: {
    name: 'moneyEnableOnboardingStepperAnimation',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  moneyEnableSplash: {
    name: 'moneyEnableSplash',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.21.0',
    },
    status: FeatureFlagStatus.Active,
  },

  moneyHeadlessAllProviders: {
    name: 'moneyHeadlessAllProviders',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '0.0.0': {
          enabled: false,
          featureVersion: '1',
        },
        '8.10.0': {
          featureVersion: '1',
          enabled: true,
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  moneyMovementNeobank: {
    name: 'moneyMovementNeobank',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      regionCurrencies: {
        BR: 'BRL',
        US: 'USD',
      },
      regions: [],
      defaultCurrency: 'USD',
      enabled: false,
      minimumVersion: '8.20.0',
    },
    status: FeatureFlagStatus.Active,
  },

  moneyMovementNeobankBrl: {
    name: 'moneyMovementNeobankBrl',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        name: 'on',
        scope: {
          value: 1,
          type: 'threshold',
        },
        value: {
          layout: 'Pix',
          minimumVersion: '8.20.0',
          regions: ['BR'],
          currency: 'BRL',
          enabled: true,
        },
      },
      {
        value: {
          enabled: false,
          layout: 'Pix',
          minimumVersion: '8.20.0',
          regions: ['BR'],
          currency: 'BRL',
        },
        name: 'off',
        scope: {
          value: 1,
          type: 'threshold',
        },
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  moneyMovementNeobankEur: {
    name: 'moneyMovementNeobankEur',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        scope: {
          type: 'threshold',
          value: -1,
        },
        value: {
          regions: [
            'AT',
            'BE',
            'HR',
            'CY',
            'CZ',
            'DK',
            'EE',
            'FI',
            'FR',
            'DE',
            'GR',
            'HU',
            'IS',
            'IE',
            'IT',
            'LV',
            'LI',
            'LT',
            'LU',
            'MT',
            'NL',
            'NO',
            'PL',
            'PT',
            'RO',
            'SK',
            'SI',
            'ES',
            'SE',
          ],
          currency: 'EUR',
          enabled: true,
          layout: 'Sepa',
          minimumVersion: '8.22.0',
        },
        name: 'on',
      },
      {
        value: {
          minimumVersion: '8.22.0',
          regions: [
            'AT',
            'BE',
            'HR',
            'CY',
            'CZ',
            'DK',
            'EE',
            'FI',
            'FR',
            'DE',
            'GR',
            'HU',
            'IS',
            'IE',
            'IT',
            'LV',
            'LI',
            'LT',
            'LU',
            'MT',
            'NL',
            'NO',
            'PL',
            'PT',
            'RO',
            'SK',
            'SI',
            'ES',
            'SE',
          ],
          currency: 'EUR',
          enabled: false,
          layout: 'Sepa',
        },
        name: 'off',
        scope: {
          type: 'threshold',
          value: 1,
        },
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  moneyMovementNeobankOfframpBrl: {
    name: 'moneyMovementNeobankOfframpBrl',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        name: 'on',
        scope: {
          type: 'threshold',
          value: -1,
        },
        value: {
          currency: 'BRL',
          enabled: true,
          minimumVersion: '8.25.0',
          regions: ['BR'],
        },
      },
      {
        scope: {
          type: 'threshold',
          value: 1,
        },
        value: {
          minimumVersion: '8.25.0',
          regions: ['BR'],
          currency: 'BRL',
          enabled: false,
        },
        name: 'off',
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  moneyMovementNeobankOfframpUsd: {
    name: 'moneyMovementNeobankOfframpUsd',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        name: 'on',
        scope: {
          value: -1,
          type: 'threshold',
        },
        value: {
          enabled: true,
          minimumVersion: '8.25.0',
          regions: ['US'],
          currency: 'USD',
        },
      },
      {
        scope: {
          value: 1,
          type: 'threshold',
        },
        value: {
          minimumVersion: '8.25.0',
          regions: ['US'],
          currency: 'USD',
          enabled: false,
        },
        name: 'off',
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  moneyMovementNeobankUsd: {
    name: 'moneyMovementNeobankUsd',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        value: {
          minimumVersion: '8.21.0',
          regions: ['US'],
          currency: 'USD',
          enabled: true,
          layout: 'UsBank',
        },
        name: 'on',
        scope: {
          type: 'threshold',
          value: 1,
        },
      },
      {
        scope: {
          value: 1,
          type: 'threshold',
        },
        value: {
          enabled: false,
          layout: 'UsBank',
          minimumVersion: '8.21.0',
          regions: ['US'],
          currency: 'USD',
        },
        name: 'off',
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  moneyShowMoneyAccountAddress: {
    name: 'moneyShowMoneyAccountAddress',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '0.0.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  moneyVbaActivityDepositFromAddresses: {
    name: 'moneyVbaActivityDepositFromAddresses',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [],
    status: FeatureFlagStatus.Active,
  },

  moneyVbaCompletedActivityEnabled: {
    name: 'moneyVbaCompletedActivityEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.20.0',
    },
    status: FeatureFlagStatus.Active,
  },

  moneyVbaPendingActivityEnabled: {
    name: 'moneyVbaPendingActivityEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.20.0',
    },
    status: FeatureFlagStatus.Active,
  },

  moneyBrandRefresh: {
    name: 'moneyBrandRefresh',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.20.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  musd1313AbtestEarnSectionOnHomepage: {
    name: 'musd1313AbtestEarnSectionOnHomepage',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        scope: {
          value: 1,
          type: 'percentage_rollout',
        },
        thresholdName: 'control',
        thresholdVersion: 2,
        value: 'control',
        name: 'control',
      },
      {
        name: 'treatment',
        scope: {
          type: 'percentage_rollout',
          value: 0,
        },
        thresholdName: 'treatment',
        thresholdVersion: 2,
        value: 'treatment',
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  nativeTabBarEnabled: {
    name: 'nativeTabBarEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  networkAssetsSnapsMigrationSolana: {
    name: 'networkAssetsSnapsMigrationSolana',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.19.0': {
          minimumSnapVersion: '7.2.0',
          stage: 1,
          featureVersion: '1',
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  networkAssetsSnapsMigrationStellar: {
    name: 'networkAssetsSnapsMigrationStellar',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.19.0': {
          minimumSnapVersion: '2.0.0',
          stage: 1,
          featureVersion: '1',
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  networkAssetsSnapsMigrationTron: {
    name: 'networkAssetsSnapsMigrationTron',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.19.0': {
          featureVersion: '1',
          minimumSnapVersion: '4.3.0',
          stage: 1,
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  perpsAdvancedChartEnabled: {
    name: 'perpsAdvancedChartEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  perpsAdvancedChartEnabledV2: {
    name: 'perpsAdvancedChartEnabledV2',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.3.0',
    },
    status: FeatureFlagStatus.Active,
  },

  perpsCrossMarginEnabled: {
    name: 'perpsCrossMarginEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.24.0',
    },
    status: FeatureFlagStatus.Active,
  },

  perpsDefaultPayTokenWhenNoBalanceEnabled: {
    name: 'perpsDefaultPayTokenWhenNoBalanceEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  perpsLighterProviderEnabled: {
    name: 'perpsLighterProviderEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.10.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  perpsMobileChase: {
    name: 'perpsMobileChase',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.15.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  perpsMobileScale: {
    name: 'perpsMobileScale',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.15.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  perpsMobileTwap: {
    name: 'perpsMobileTwap',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.15.0',
    },
    status: FeatureFlagStatus.Active,
  },

  perpsMultiProviderModeEnabled: {
    name: 'perpsMultiProviderModeEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '0.0.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  perpsProTriggeredOrdersEnabled: {
    name: 'perpsProTriggeredOrdersEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.11.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  perpsRecentlyAddedEnabled: {
    name: 'perpsRecentlyAddedEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.5.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  perpsRecentlyViewedEnabled: {
    name: 'perpsRecentlyViewedEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.10.0',
    },
    status: FeatureFlagStatus.Active,
  },

  perpsRelatedMarkets: {
    name: 'perpsRelatedMarkets',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '7.68.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  perpsSlippageConfig: {
    name: 'perpsSlippageConfig',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '7.0.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  perpsTopMoversEnabled: {
    name: 'perpsTopMoversEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '7.81.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  perpsWatchlistV2Enabled: {
    name: 'perpsWatchlistV2Enabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '7.82.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  perpsBrandRefresh: {
    name: 'perpsBrandRefresh',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.20.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  perpsClosePositionLimitOrderEnabled: {
    name: 'perpsClosePositionLimitOrderEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.3.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  perpsCompetitionBannerEnabled: {
    name: 'perpsCompetitionBannerEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '7.80.0',
    },
    status: FeatureFlagStatus.Active,
  },

  perpsMarketAboutEnabled: {
    name: 'perpsMarketAboutEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '7.0.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  perpsPositionModifyPreviewEnabled: {
    name: 'perpsPositionModifyPreviewEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.15.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  perpsPriceAlertsEnabled: {
    name: 'perpsPriceAlertsEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.15.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  perpsPriceAlertsPercentChangeEnabled: {
    name: 'perpsPriceAlertsPercentChangeEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.17.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  perpsProModeEnabled: {
    name: 'perpsProModeEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.8.0',
    },
    status: FeatureFlagStatus.Active,
  },

  perpsProductsEnabled: {
    name: 'perpsProductsEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '7.82.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  perpsRebatesEnabled: {
    name: 'perpsRebatesEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.20.0',
    },
    status: FeatureFlagStatus.Active,
  },

  perpsShowFullAssetNames: {
    name: 'perpsShowFullAssetNames',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.3.0',
    },
    status: FeatureFlagStatus.Active,
  },

  perpsSocialEnabled: {
    name: 'perpsSocialEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.21.0',
    },
    status: FeatureFlagStatus.Active,
  },

  perpsTAT1937AbtestButtonColor: {
    name: 'perpsTAT1937AbtestButtonColor',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.3.0': [
          {
            scope: {
              type: 'threshold',
              value: 1,
            },
            thresholdName: 'colors — full rollout',
            thresholdVersion: 2,
            value: 'colors',
          },
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  perpsTAT3597AbtestPerpsSectionPriority: {
    name: 'perpsTAT3597AbtestPerpsSectionPriority',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.15.0': [
          {
            name: 'treatment',
            scope: {
              value: 1,
              type: 'threshold',
            },
            thresholdName: 'treatment — full rollout',
            thresholdVersion: 2,
            value: 'treatment',
          },
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  perpsTAT3793AbtestPerpsHomeExplore: {
    name: 'perpsTAT3793AbtestPerpsHomeExplore',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.18.0': [
          {
            value: 'control',
            scope: {
              value: 0.5,
              type: 'threshold',
            },
            thresholdName: 'control',
            thresholdVersion: 2,
          },
          {
            thresholdVersion: 2,
            value: 'treatment',
            scope: {
              type: 'threshold',
              value: 1,
            },
            thresholdName: 'treatment',
          },
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  perpsTAT3938AbtestScreenVsBottomSheet: {
    name: 'perpsTAT3938AbtestScreenVsBottomSheet',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.15.0': [
          {
            scope: {
              type: 'threshold',
              value: 1,
            },
            thresholdName: 'treatment — full rollout',
            thresholdVersion: 2,
            value: 'treatment',
          },
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  perpsTAT4021AbtestPerpsHeaderMarketList: {
    name: 'perpsTAT4021AbtestPerpsHeaderMarketList',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.20.0': [
          {
            thresholdName: 'treatment — full rollout',
            thresholdVersion: 2,
            value: 'treatment',
            scope: {
              type: 'threshold',
              value: 1,
            },
          },
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  perpsTAT4046AbtestFeeDisplayFormat: {
    name: 'perpsTAT4046AbtestFeeDisplayFormat',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.20.0': [
          {
            thresholdVersion: 2,
            value: 'control',
            scope: {
              value: 1,
              type: 'threshold',
            },
            thresholdName: 'control',
          },
          {
            thresholdVersion: 2,
            value: 'treatment',
            scope: {
              value: 0,
              type: 'threshold',
            },
            thresholdName: 'treatment',
          },
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  perpsTAT4267AbtestLiveTrades: {
    name: 'perpsTAT4267AbtestLiveTrades',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.22.0': [
          {
            thresholdName: 'control — 50%',
            thresholdVersion: 2,
            value: 'control',
            scope: {
              type: 'threshold',
              value: 0.5,
            },
          },
          {
            thresholdName: 'treatment — 50%',
            thresholdVersion: 2,
            value: 'treatment',
            scope: {
              type: 'threshold',
              value: 1,
            },
          },
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  perpsTAT4876AbtestChartIndicators: {
    name: 'perpsTAT4876AbtestChartIndicators',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.24.0': [
          {
            value: 'treatment',
            name: 'treatment',
            scope: {
              type: 'threshold',
              value: 1,
            },
            thresholdName: 'treatment — full rollout',
            thresholdVersion: 2,
          },
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  perpsTerminalBackendEnabled: {
    name: 'perpsTerminalBackendEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.3.0',
    },
    status: FeatureFlagStatus.Active,
  },

  platformTestStructure: {
    name: 'platformTestStructure',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  prePushPromptEnabled: {
    name: 'prePushPromptEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '7.80.0',
    },
    status: FeatureFlagStatus.Active,
  },

  predictBottomSheet: {
    name: 'predictBottomSheet',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '7.78.0',
    },
    status: FeatureFlagStatus.Active,
  },

  predictClobV2: {
    name: 'predictClobV2',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '7.73.1',
    },
    status: FeatureFlagStatus.Active,
  },

  predictClobV2UseLegacyClobHost: {
    name: 'predictClobV2UseLegacyClobHost',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  predictConfig: {
    name: 'predictConfig',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '0.0.0': {
          enabled: false,
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  predictCryptoPriceFeed: {
    name: 'predictCryptoPriceFeed',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.20.0',
      chainlinkApiKey: '35c56598-ef53-4987-ae01-1256ed4ac7e4',
    },
    status: FeatureFlagStatus.Active,
  },

  predictDisablePolymarketV2Markets: {
    name: 'predictDisablePolymarketV2Markets',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.17.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  predictExtendedSportsMarkets: {
    name: 'predictExtendedSportsMarkets',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '7.82.0': {
          enabled: true,
          enabledSportsMarketTypes: [
            'moneyline',
            'spreads',
            'totals',
            'both_teams_to_score',
            'both_teams_to_score_first_half',
            'both_teams_to_score_second_half',
            'first_half_totals',
            'second_half_totals',
            'soccer_first_to_score',
            'soccer_halftime_result',
            'soccer_second_half_result',
            'soccer_player_goals',
            'team_totals',
            'soccer_team_totals',
            'basketball_team_to_score_first',
            'soccer_exact_score',
            'soccer_team_to_advance',
            'soccer_extra_time',
            'soccer_penalty_shootout',
          ],
          leagues: [
            'nba',
            'wnba',
            'mlb',
            'nhl',
            'fifwc',
            'ucl',
            'epl',
            'lal',
            'sea',
            'bun',
            'mls',
            'fif',
            'atp',
            'wta',
            'itf',
          ],
          minimumVersion: '7.82.0',
        },
        '8.10.0': {
          leagues: [
            'nba',
            'wnba',
            'mlb',
            'kbo',
            'npb',
            'cpbl',
            'nhl',
            'shl',
            'khl',
            'cehl',
            'dehl',
            'fifwc',
            'ucl',
            'epl',
            'lal',
            'sea',
            'bun',
            'mls',
            'fif',
            'uel',
            'col',
            'fl1',
            'ere',
            'bra',
            'por',
            'bel1',
            'elc',
            'lib',
            'nfl',
            'cfb',
            'cfl',
            'atp',
            'wta',
            'itf',
            'cs2',
            'lol',
            'dota2',
            'val',
            'r6siege',
            'usc',
            'efa',
            'clf',
            'saf1',
          ],
          minimumVersion: '8.10.0',
          enabled: true,
          enabledSportsMarketTypes: [
            'moneyline',
            'spreads',
            'totals',
            'first_half_moneyline',
            'first_half_spreads',
            'both_teams_to_score',
            'both_teams_to_score_first_half',
            'both_teams_to_score_second_half',
            'first_half_totals',
            'second_half_totals',
            'soccer_first_to_score',
            'soccer_halftime_result',
            'soccer_second_half_result',
            'soccer_player_goals',
            'team_totals',
            'team_totals_home',
            'team_totals_away',
            'anytime_touchdowns',
            'first_touchdowns',
            'rushing_yards',
            'receiving_yards',
            'soccer_team_totals',
            'basketball_team_to_score_first',
            'soccer_exact_score',
            'soccer_team_to_advance',
            'soccer_extra_time',
            'soccer_penalty_shootout',
            'child_moneyline',
            'map_handicap',
            'round_handicap_game_1',
            'round_handicap_game_2',
            'round_handicap_game_3',
            'round_handicap_game_4',
            'round_handicap_game_5',
            'round_over_under_game_1',
            'round_over_under_game_2',
            'round_over_under_game_3',
            'round_over_under_game_4',
            'round_over_under_game_5',
            'first_blood_game',
            'kill_over_under_game',
            'map_participant_win_total',
            'cs2_odd_even_total_kills',
            'cs2_odd_even_total_rounds',
            'lol_both_teams_baron',
            'lol_both_teams_dragon',
            'lol_both_teams_inhibitors',
            'lol_odd_even_total_kills',
            'lol_penta_kill',
            'lol_quadra_kill',
            'dota2_both_teams_barracks',
            'dota2_both_teams_roshan',
            'dota2_game_ends_daytime',
            'dota2_rampage',
            'dota2_ultra_kill',
          ],
        },
        '8.4.0': {
          leagues: [
            'nba',
            'wnba',
            'mlb',
            'nhl',
            'fifwc',
            'ucl',
            'epl',
            'lal',
            'sea',
            'bun',
            'mls',
            'fif',
            'atp',
            'wta',
            'itf',
            'cs2',
            'lol',
            'dota2',
            'val',
            'r6siege',
          ],
          minimumVersion: '8.4.0',
          enabled: true,
          enabledSportsMarketTypes: [
            'moneyline',
            'spreads',
            'totals',
            'both_teams_to_score',
            'both_teams_to_score_first_half',
            'both_teams_to_score_second_half',
            'first_half_totals',
            'second_half_totals',
            'soccer_first_to_score',
            'soccer_halftime_result',
            'soccer_second_half_result',
            'soccer_player_goals',
            'team_totals',
            'soccer_team_totals',
            'basketball_team_to_score_first',
            'soccer_exact_score',
            'soccer_team_to_advance',
            'soccer_extra_time',
            'soccer_penalty_shootout',
            'child_moneyline',
            'map_handicap',
            'round_handicap_game_1',
            'round_handicap_game_2',
            'round_handicap_game_3',
            'round_handicap_game_4',
            'round_handicap_game_5',
            'round_over_under_game_1',
            'round_over_under_game_2',
            'round_over_under_game_3',
            'round_over_under_game_4',
            'round_over_under_game_5',
            'first_blood_game',
            'kill_over_under_game',
            'map_participant_win_total',
            'cs2_odd_even_total_kills',
            'cs2_odd_even_total_rounds',
            'lol_both_teams_baron',
            'lol_both_teams_dragon',
            'lol_both_teams_inhibitors',
            'lol_odd_even_total_kills',
            'lol_penta_kill',
            'lol_quadra_kill',
            'dota2_both_teams_barracks',
            'dota2_both_teams_roshan',
            'dota2_game_ends_daytime',
            'dota2_rampage',
            'dota2_ultra_kill',
          ],
        },
        '8.6.0': {
          enabledSportsMarketTypes: [
            'moneyline',
            'spreads',
            'totals',
            'first_half_moneyline',
            'both_teams_to_score',
            'both_teams_to_score_first_half',
            'both_teams_to_score_second_half',
            'first_half_totals',
            'second_half_totals',
            'soccer_first_to_score',
            'soccer_halftime_result',
            'soccer_second_half_result',
            'soccer_player_goals',
            'team_totals',
            'soccer_team_totals',
            'basketball_team_to_score_first',
            'soccer_exact_score',
            'soccer_team_to_advance',
            'soccer_extra_time',
            'soccer_penalty_shootout',
            'child_moneyline',
            'map_handicap',
            'round_handicap_game_1',
            'round_handicap_game_2',
            'round_handicap_game_3',
            'round_handicap_game_4',
            'round_handicap_game_5',
            'round_over_under_game_1',
            'round_over_under_game_2',
            'round_over_under_game_3',
            'round_over_under_game_4',
            'round_over_under_game_5',
            'first_blood_game',
            'kill_over_under_game',
            'map_participant_win_total',
            'cs2_odd_even_total_kills',
            'cs2_odd_even_total_rounds',
            'lol_both_teams_baron',
            'lol_both_teams_dragon',
            'lol_both_teams_inhibitors',
            'lol_odd_even_total_kills',
            'lol_penta_kill',
            'lol_quadra_kill',
            'dota2_both_teams_barracks',
            'dota2_both_teams_roshan',
            'dota2_game_ends_daytime',
            'dota2_rampage',
            'dota2_ultra_kill',
          ],
          leagues: [
            'nba',
            'wnba',
            'mlb',
            'kbo',
            'npb',
            'cpbl',
            'nhl',
            'shl',
            'khl',
            'cehl',
            'dehl',
            'fifwc',
            'ucl',
            'epl',
            'lal',
            'sea',
            'bun',
            'mls',
            'fif',
            'uel',
            'col',
            'fl1',
            'ere',
            'bra',
            'por',
            'bel1',
            'elc',
            'lib',
            'nfl',
            'cfb',
            'cfl',
            'atp',
            'wta',
            'itf',
            'cs2',
            'lol',
            'dota2',
            'val',
            'r6siege',
            'usc',
            'efa',
            'clf',
            'saf1',
          ],
          minimumVersion: '8.6.0',
          enabled: true,
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  predictFeedBanner: {
    name: 'predictFeedBanner',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  predictFeedCarousel: {
    name: 'predictFeedCarousel',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '7.64.0': {
          enabled: true,
        },
        '8.11.0': {
          mode: 'live',
          priorityOrder: ['10684'],
          enabled: true,
          minimumVersion: '8.11.0',
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  predictHomeRedesign: {
    name: 'predictHomeRedesign',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.6.0',
    },
    status: FeatureFlagStatus.Active,
  },

  predictPortfolio: {
    name: 'predictPortfolio',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '7.81.0',
    },
    status: FeatureFlagStatus.Active,
  },

  predictSportsFeed: {
    name: 'predictSportsFeed',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      tabs: [
        {
          titleKey: 'predict.feed.tabs.all',
          chips: [
            {
              titleKey: 'predict.feed.filters.games',
              id: 'games',
              kind: 'games',
            },
            {
              id: 'props',
              kind: 'props',
              titleKey: 'predict.feed.filters.props',
            },
          ],
          defaultFilterId: 'games',
          id: 'all',
          tagSlug: 'sports',
        },
        {
          defaultFilterId: 'games',
          id: 'soccer',
          tagSlug: 'soccer',
          titleKey: 'predict.feed.tabs.soccer',
          chips: [
            {
              titleKey: 'predict.feed.filters.games',
              id: 'games',
              kind: 'games',
            },
            {
              kind: 'props',
              titleKey: 'predict.feed.filters.props',
              id: 'props',
            },
            {
              tagSlug: 'EPL',
              titleKey: 'predict.feed.filters.EPL',
              id: 'EPL',
              kind: 'tag',
            },
            {
              titleKey: 'predict.feed.filters.la-liga',
              id: 'la-liga',
              kind: 'tag',
              tagSlug: 'la-liga',
            },
            {
              id: 'serie-a',
              kind: 'tag',
              tagSlug: 'sea',
              titleKey: 'predict.feed.filters.serie-a',
            },
            {
              tagSlug: 'bundesliga',
              titleKey: 'predict.feed.filters.bundesliga',
              id: 'bundesliga',
              kind: 'tag',
            },
            {
              kind: 'tag',
              tagSlug: 'ligue-1',
              titleKey: 'predict.feed.filters.ligue-1',
              id: 'ligue-1',
            },
            {
              id: 'champions-league',
              kind: 'tag',
              tagSlug: 'ucl',
              titleKey: 'predict.feed.filters.champions-league',
            },
            {
              kind: 'tag',
              tagSlug: 'uel',
              titleKey: 'predict.feed.filters.uel',
              id: 'uel',
            },
            {
              kind: 'tag',
              label: 'Conference League',
              tagSlug: 'europa-conference-league',
              titleKey: 'predict.feed.filters.europa-conference-league',
              id: 'europa-conference-league',
            },
            {
              titleKey: 'predict.feed.filters.mls',
              id: 'mls',
              kind: 'tag',
              tagSlug: 'mls',
            },
            {
              tagSlug: 'lib',
              titleKey: 'predict.feed.filters.lib',
              id: 'lib',
              kind: 'tag',
              queryParams:
                'active=true&archived=false&closed=false&order=startTime&ascending=true&tag_slug=lib&start_time_min=2026-08-12T12:00:00Z',
            },
          ],
        },
        {
          chips: [
            {
              id: 'games',
              kind: 'games',
              titleKey: 'predict.feed.filters.games',
            },
            {
              id: 'props',
              kind: 'props',
              titleKey: 'predict.feed.filters.props',
            },
            {
              id: 'mlb',
              kind: 'tag',
              tagSlug: 'mlb',
              titleKey: 'predict.feed.filters.mlb',
            },
            {
              tagSlug: 'kbo',
              titleKey: 'predict.feed.filters.kbo',
              id: 'kbo',
              kind: 'tag',
            },
            {
              tagSlug: 'npb',
              titleKey: 'predict.feed.filters.npb',
              id: 'npb',
              kind: 'tag',
            },
            {
              tagSlug: 'cpbl',
              titleKey: 'predict.feed.filters.cpbl',
              id: 'cpbl',
              kind: 'tag',
            },
          ],
          defaultFilterId: 'games',
          id: 'baseball',
          tagSlug: 'baseball',
          titleKey: 'predict.feed.tabs.baseball',
        },
        {
          id: 'football',
          queryParams:
            'active=true&archived=false&closed=false&order=startTime&ascending=true&tag_id=100639&tag_id=450',
          tagSlug: 'football',
          titleKey: 'predict.feed.tabs.football',
          chips: [
            {
              id: 'games',
              kind: 'games',
              queryParams:
                'active=true&archived=false&closed=false&order=startTime&ascending=true&tag_slug=games&tag_id=450&tag_id=105599&tag_id=103990&tag_id=100351',
              titleKey: 'predict.feed.filters.games',
            },
            {
              tagSlug: 'footbal',
              titleKey: 'predict.feed.filters.props',
              id: 'props',
              kind: 'props',
            },
            {
              kind: 'tag',
              tagSlug: 'nfl',
              titleKey: 'predict.feed.filters.nfl',
              id: 'nfl',
            },
            {
              tagSlug: 'nfl-team-futures',
              titleKey: 'predict.feed.filters.nfl-team-futures',
              id: 'nfl-team-futures',
              kind: 'tag',
            },
            {
              kind: 'tag',
              tagSlug: 'nfl-free-agency',
              titleKey: 'predict.feed.filters.nfl-free-agency',
              id: 'nfl-free-agency',
            },
            {
              id: 'cfb',
              kind: 'tag',
              tagSlug: 'cfb',
              titleKey: 'predict.feed.filters.cfb',
            },
          ],
          defaultFilterId: 'games',
        },
        {
          defaultFilterId: 'games',
          id: 'basketball',
          tagSlug: 'basketball',
          titleKey: 'predict.feed.tabs.basketball',
          chips: [
            {
              kind: 'games',
              queryParams:
                'active=true&archived=false&closed=false&order=startTime&ascending=true&tag_slug=games&tag_id=745&tag_id=105450&tag_id=100254',
              titleKey: 'predict.feed.filters.games',
              id: 'games',
            },
            {
              titleKey: 'predict.feed.filters.props',
              id: 'props',
              kind: 'props',
            },
            {
              titleKey: 'predict.feed.filters.nba',
              id: 'nba',
              kind: 'tag',
              tagSlug: 'nba',
            },
            {
              tagSlug: 'nba-free-agency',
              titleKey: 'predict.feed.filters.nba-free-agency',
              id: 'nba-free-agency',
              kind: 'tag',
            },
            {
              id: 'wnba',
              kind: 'tag',
              tagSlug: 'wnba',
              titleKey: 'predict.feed.filters.wnba',
            },
          ],
        },
        {
          id: 'esports',
          tagSlug: 'esports',
          titleKey: 'predict.feed.tabs.esports',
          chips: [
            {
              id: 'games',
              kind: 'games',
              titleKey: 'predict.feed.filters.games',
            },
            {
              id: 'props',
              kind: 'props',
              titleKey: 'predict.feed.filters.props',
            },
            {
              titleKey: 'predict.feed.filters.league-of-legends',
              id: 'league-of-legends',
              kind: 'tag',
              tagSlug: 'league-of-legends',
            },
            {
              titleKey: 'predict.feed.filters.counter-strike-2',
              id: 'counter-strike-2',
              kind: 'tag',
              tagSlug: 'counter-strike-2',
            },
            {
              tagSlug: 'valorant',
              titleKey: 'predict.feed.filters.valorant',
              id: 'valorant',
              kind: 'tag',
            },
            {
              tagSlug: 'dota-2',
              titleKey: 'predict.feed.filters.dota-2',
              id: 'dota-2',
              kind: 'tag',
            },
            {
              kind: 'tag',
              tagSlug: 'rainbow-six-siege',
              titleKey: 'predict.feed.filters.rainbow-six-siege',
              id: 'rainbow-six-siege',
            },
          ],
          defaultFilterId: 'games',
        },
        {
          id: 'tennis',
          tagSlug: 'tennis',
          titleKey: 'predict.feed.tabs.tennis',
          chips: [
            {
              titleKey: 'predict.feed.filters.games',
              id: 'games',
              kind: 'games',
            },
            {
              id: 'props',
              kind: 'props',
              titleKey: 'predict.feed.filters.props',
            },
            {
              id: 'atp',
              kind: 'tag',
              queryParams:
                'active=true&archived=false&closed=false&order=startTime&ascending=true&series_id=10365',
              tagSlug: 'atp',
              titleKey: 'predict.feed.filters.atp',
            },
            {
              titleKey: 'predict.feed.filters.wta',
              id: 'wta',
              kind: 'tag',
              queryParams:
                'active=true&archived=false&closed=false&order=startTime&ascending=true&series_id=10366',
              tagSlug: 'wta',
            },
            {
              tagSlug: 'itf',
              titleKey: 'predict.feed.filters.itf',
              id: 'itf',
              kind: 'tag',
              queryParams:
                'active=true&archived=false&closed=false&order=startTime&ascending=true&series_id=11634',
            },
          ],
          defaultFilterId: 'games',
        },
        {
          id: 'cricket',
          tagSlug: 'cricket',
          titleKey: 'predict.feed.tabs.cricket',
          chips: [
            {
              titleKey: 'predict.feed.filters.games',
              id: 'games',
              kind: 'games',
            },
            {
              tagSlug: 'international-cricket',
              titleKey: 'predict.feed.filters.international-cricket',
              id: 'international-cricket',
              kind: 'tag',
            },
          ],
          defaultFilterId: 'games',
        },
        {
          defaultFilterId: 'games',
          id: 'golf',
          tagSlug: 'golf',
          titleKey: 'predict.feed.tabs.golf',
          chips: [
            {
              kind: 'props',
              titleKey: 'predict.feed.filters.props',
              id: 'props',
            },
            {
              tagSlug: 'pga-tour',
              titleKey: 'predict.feed.filters.pga-tour',
              id: 'pga-tour',
              kind: 'tag',
            },
            {
              titleKey: 'predict.feed.filters.liv-golf',
              id: 'liv-golf',
              kind: 'tag',
              tagSlug: 'liv-golf',
            },
          ],
        },
        {
          chips: [
            {
              kind: 'games',
              queryParams:
                'active=true&archived=false&closed=false&order=startTime&ascending=true&tag_slug=games&tag_id=279&tag_id=683',
              titleKey: 'predict.feed.filters.fights',
              id: 'games',
            },
            {
              kind: 'tag',
              tagSlug: 'ufc',
              titleKey: 'predict.feed.filters.ufc',
              id: 'ufc',
            },
            {
              titleKey: 'predict.feed.filters.boxing',
              id: 'boxing',
              kind: 'tag',
              tagSlug: 'boxing',
            },
          ],
          defaultFilterId: 'games',
          id: 'combat',
          tagSlug: 'combat',
          titleKey: 'predict.feed.tabs.combat',
        },
        {
          titleKey: 'predict.feed.tabs.hockey',
          chips: [
            {
              kind: 'props',
              titleKey: 'predict.feed.filters.props',
              id: 'props',
            },
            {
              titleKey: 'predict.feed.filters.nhl',
              id: 'nhl',
              kind: 'tag',
              tagSlug: 'nhl',
            },
          ],
          defaultFilterId: 'games',
          id: 'hockey',
          tagSlug: 'hockey',
        },
      ],
      enabled: true,
      minimumVersion: '8.6.0',
    },
    status: FeatureFlagStatus.Active,
  },

  predictSubscriptionFeeWaiverEnabled: {
    name: 'predictSubscriptionFeeWaiverEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  predictTabFeaturedCarousel: {
    name: 'predictTabFeaturedCarousel',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '0.0.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  predictUpDown: {
    name: 'predictUpDown',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '7.79.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  predictWimbledon: {
    name: 'predictWimbledon',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  predictWorldCup: {
    name: 'predictWorldCup',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '0.0.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  predictBrandRefresh: {
    name: 'predictBrandRefresh',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.20.0',
    },
    status: FeatureFlagStatus.Active,
  },

  predictHomepageDiscoveryNbaChampionEnabled: {
    name: 'predictHomepageDiscoveryNbaChampionEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '7.77.0',
    },
    status: FeatureFlagStatus.Active,
  },

  priceAlertsEnabled: {
    name: 'priceAlertsEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.2.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  productSafetyScamQuestionnaireEnabled: {
    name: 'productSafetyScamQuestionnaireEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        name: 'control',
        scope: {
          type: 'threshold',
          value: 0,
        },
      },
      {
        scope: {
          value: 1,
          type: 'threshold',
        },
        name: 'treatment',
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  pullToRefreshFoxKillSwitch: {
    name: 'pullToRefreshFoxKillSwitch',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  quickBuyPostTradeShareHintEnabled: {
    name: 'quickBuyPostTradeShareHintEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.21.0',
    },
    status: FeatureFlagStatus.Active,
  },

  rampsServiceDisruptionModal: {
    name: 'rampsServiceDisruptionModal',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  rampsOffRampNonEvm: {
    name: 'rampsOffRampNonEvm',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  rampsProvidersAheadOfHistory: {
    name: 'rampsProvidersAheadOfHistory',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.22.0',
      providerIds: [],
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  rampsTransakWidgetUrlProxy: {
    name: 'rampsTransakWidgetUrlProxy',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.6.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  rewardsFirstPredictOnUsEnabled: {
    name: 'rewardsFirstPredictOnUsEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '7.8.0',
    },
    status: FeatureFlagStatus.Active,
  },

  rewardsMoneyControllerEnabled: {
    name: 'rewardsMoneyControllerEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.18.0',
    },
    status: FeatureFlagStatus.Active,
  },

  routeRestoration: {
    name: 'routeRestoration',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  sentry: {
    name: 'sentry',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      transactionSampleRates: {
        'Swap Quote Fetch': {
          expiresAt: '2027-01-03',
          android: 0.3,
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  slowNetworkBanner: {
    name: 'slowNetworkBanner',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '8.21.0',
    },
    status: FeatureFlagStatus.Active,
  },

  smartTransactionsAllowedRpcHosts: {
    name: 'smartTransactionsAllowedRpcHosts',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      '.infura.io',
      '.binance.org',
      'mainnet.base.org',
      'rpc.linea.build',
    ],
    status: FeatureFlagStatus.Active,
  },

  socialAIQuickBuyStreamQuotes: {
    name: 'socialAIQuickBuyStreamQuotes',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.3.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  socialAiAssetDetailsQuickBuy: {
    name: 'socialAiAssetDetailsQuickBuy',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  socialAiTSA1042AbtestLeaderboardLandingFeed: {
    name: 'socialAiTSA1042AbtestLeaderboardLandingFeed',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.10.0': [
          {
            value: 'control',
            scope: {
              type: 'threshold',
              value: 1,
            },
            thresholdName: 'control — 100%',
            thresholdVersion: 2,
          },
          {
            thresholdName: 'treatment — 0%',
            thresholdVersion: 2,
            value: 'treatment',
            scope: {
              value: 1,
              type: 'threshold',
            },
          },
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  socialAiTSA1122AbtestSocialBundleV1: {
    name: 'socialAiTSA1122AbtestSocialBundleV1',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.21.0': [
          {
            value: 'control',
            scope: {
              type: 'threshold',
              value: 0,
            },
            thresholdName: 'control — 0%',
            thresholdVersion: 2,
          },
          {
            thresholdName: 'treatment — 100%',
            thresholdVersion: 2,
            value: 'treatment',
            scope: {
              value: 1,
              type: 'threshold',
            },
          },
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  socialAiTSA1925AbtestSocialOnboarding: {
    name: 'socialAiTSA1925AbtestSocialOnboarding',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.24.0': [
          {
            scope: {
              value: 0.34,
              type: 'threshold',
            },
            thresholdName: 'control — 34%',
            thresholdVersion: 2,
            value: 'control',
          },
          {
            thresholdVersion: 2,
            value: 'treatment',
            scope: {
              type: 'threshold',
              value: 0.67,
            },
            thresholdName: 'treatment — 33%',
          },
          {
            scope: {
              type: 'threshold',
              value: 1,
            },
            thresholdName: 'contextualSheet — 33%',
            thresholdVersion: 2,
            value: 'contextualSheet',
          },
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  socialAiTSA495AbtestCardRotationInterval: {
    name: 'socialAiTSA495AbtestCardRotationInterval',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  socialAiTSA531AbtestWhatsHappeningExplore: {
    name: 'socialAiTSA531AbtestWhatsHappeningExplore',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        scope: {
          type: 'percentage_rollout',
          value: 0.5,
        },
        name: 'control',
      },
      {
        name: 'treatment',
        scope: {
          type: 'percentage_rollout',
          value: 1,
        },
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  socialAiTSA612AbtestQuickBuy: {
    name: 'socialAiTSA612AbtestQuickBuy',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        scope: {
          type: 'percentage_rollout',
          value: 0,
        },
        name: 'control',
      },
      {
        name: 'treatment',
        scope: {
          type: 'percentage_rollout',
          value: 1,
        },
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  socialAiTSA901AbtestTopTradersBuyAction: {
    name: 'socialAiTSA901AbtestTopTradersBuyAction',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.4.0': [
          {
            value: 'control',
            scope: {
              type: 'threshold',
              value: 0.5,
            },
            thresholdName: 'control — 50%',
            thresholdVersion: 2,
          },
          {
            thresholdName: 'treatment — 100%',
            thresholdVersion: 2,
            value: 'treatment',
            scope: {
              type: 'threshold',
              value: 1,
            },
          },
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  socialCopyTradeEnabled: {
    name: 'socialCopyTradeEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      blockedRegions: ['GB'],
    },
    status: FeatureFlagStatus.Active,
  },

  socialTraderSearchEnabled: {
    name: 'socialTraderSearchEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.24.0',
    },
    status: FeatureFlagStatus.Active,
  },

  stableTokens: {
    name: 'stableTokens',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      '0x2105': [
        '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
        '0x4e65fe4dba92790696d040ac24aa414708f5c0ab',
      ],
      '0x38': [
        '0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d',
        '0x00901a076785e0906d1028c7d6372d247bec7d61',
        '0x55d398326f99059ff775485246999027b3197955',
        '0xa9251ca9de909cb71783723713b21e4233fbf1b1',
      ],
      '0x539': ['0x00000000000000000000000000000000'],
      '0x89': [
        '0x2791bca1f2de4661ed88a30c99a7a9449aa84174',
        '0xc011a7e12a19f7b1f670d46f03b03f3342e82dfb',
      ],
      '0x8f': [
        '0x754704bc059f8c67012fed69bc8a327a5aafb603',
        '0xaca92e438df0b2401ff60da7e4337b687a2435da',
      ],
      '0xa4b1': [
        '0xaf88d065e77c8cc2239327c5edb3a432268e5831',
        '0x724dc807b04555b71ed48a6896b6f41593b8c637',
      ],
      '0xe708': ['0xaca92e438df0b2401ff60da7e4337b687a2435da'],
      '0x1': [
        '0xaca92e438df0b2401ff60da7e4337b687a2435da',
        '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',
        '0x98c23e9d8f34fefb1b7bd6a91b7ff122f4e16f5c',
        '0xdac17f958d2ee523a2206206994597c13d831ec7',
        '0x23878914efe38d27c4d67ab83ed1b93a74d4086a',
        '0x6b175474e89094c44da98b954eedeac495271d0f',
        '0x018008bfb33d285247a21d44e50697654f754e63',
      ],
    },
    status: FeatureFlagStatus.Active,
  },

  stellarAccounts: {
    name: 'stellarAccounts',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.13.0',
    },
    status: FeatureFlagStatus.Active,
  },

  stxMigrationBatchStatus: {
    name: 'stxMigrationBatchStatus',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        scope: {
          type: 'threshold',
          value: 1,
        },
        value: true,
        name: 'sentinel on',
      },
      {
        name: 'sentinel off',
        scope: {
          value: 0,
          type: 'threshold',
        },
        value: false,
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  stxMigrationCancel: {
    name: 'stxMigrationCancel',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        scope: {
          type: 'threshold',
          value: 1,
        },
        value: true,
        name: 'sentinel on',
      },
      {
        value: false,
        name: 'sentinel off',
        scope: {
          value: 0,
          type: 'threshold',
        },
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  stxMigrationGetFees: {
    name: 'stxMigrationGetFees',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        value: true,
        name: 'sentinel on',
        scope: {
          type: 'threshold',
          value: 1,
        },
      },
      {
        scope: {
          type: 'threshold',
          value: 0,
        },
        value: false,
        name: 'sentinel off',
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  stxMigrationSubmitTransactions: {
    name: 'stxMigrationSubmitTransactions',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        value: true,
        name: 'sentinel on',
        scope: {
          type: 'threshold',
          value: 1,
        },
      },
      {
        scope: {
          value: 0,
          type: 'threshold',
        },
        value: false,
        name: 'sentinel off',
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  subSUB990AbtestProSubscriptionFlow: {
    name: 'subSUB990AbtestProSubscriptionFlow',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        scope: {
          value: 0,
          type: 'percentage_rollout',
        },
        name: 'control',
      },
      {
        scope: {
          type: 'percentage_rollout',
          value: 0,
        },
        name: 'treatment',
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  subscriptionMoneyAccountOrangeEnabled: {
    name: 'subscriptionMoneyAccountOrangeEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  swapsMoneyAsDefaultDestinationAbTest: {
    name: 'swapsMoneyAsDefaultDestinationAbTest',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [],
    status: FeatureFlagStatus.Active,
  },

  swapsUndelegateRecurring: {
    name: 'swapsUndelegateRecurring',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {},
    },
    status: FeatureFlagStatus.Active,
  },

  swapsAbtestConnectionWarmup: {
    name: 'swapsAbtestConnectionWarmup',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        scope: {
          type: 'percentage_rollout',
          value: 0.5,
        },
        name: 'control',
      },
      {
        scope: {
          value: 1,
          type: 'percentage_rollout',
        },
        name: 'treatment',
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  swapsAbtestSelectAssetInputCache: {
    name: 'swapsAbtestSelectAssetInputCache',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [],
    status: FeatureFlagStatus.Active,
  },

  swapsChainValueOrderOverride: {
    name: 'swapsChainValueOrderOverride',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      positionOverrides: [],
    },
    status: FeatureFlagStatus.Active,
  },

  swapsFromMoney: {
    name: 'swapsFromMoney',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  swapsLimitOrder: {
    name: 'swapsLimitOrder',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.18.0': {
          defaultPriceTolerance: 3,
          enabled: true,
          enabledChainIds: [
            'eip155:1',
            'eip155:56',
            'eip155:8453',
            'eip155:4663',
          ],
          baseUrl: 'https://bridge.api.cx.metamask.io',
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  swapsRebateBannerEnabled: {
    name: 'swapsRebateBannerEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.18.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  swapsRecurringBuy: {
    name: 'swapsRecurringBuy',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {},
    },
    status: FeatureFlagStatus.Active,
  },

  swapsSWAPS4242AbtestTokenSelectorBalanceLayout: {
    name: 'swapsSWAPS4242AbtestTokenSelectorBalanceLayout',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        scope: {
          type: 'percentage_rollout',
          value: 0,
        },
        name: 'control',
      },
      {
        name: 'treatment',
        scope: {
          type: 'percentage_rollout',
          value: 1,
        },
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  swapsSWAPS4543AbtestPostTradeModal: {
    name: 'swapsSWAPS4543AbtestPostTradeModal',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.1.0': [
          {
            name: 'control',
            scope: {
              type: 'percentage_rollout',
              value: 0,
            },
          },
          {
            name: 'treatment',
            scope: {
              type: 'percentage_rollout',
              value: 1,
            },
          },
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  swapsSWAPS4635AbtestVerified2: {
    name: 'swapsSWAPS4635AbtestVerified2',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '8.2.0': [
          {
            scope: {
              type: 'percentage_rollout',
              value: 0.5,
            },
            name: 'control',
          },
          {
            name: 'treatment',
            scope: {
              type: 'percentage_rollout',
              value: 1,
            },
          },
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  swapsSWAPS4666AbtestDiscoveryFeedRevamp: {
    name: 'swapsSWAPS4666AbtestDiscoveryFeedRevamp',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        scope: {
          value: 0.9,
          type: 'percentage_rollout',
        },
        name: 'control',
      },
      {
        name: 'discovery_feed',
        scope: {
          type: 'percentage_rollout',
          value: 0.9,
        },
      },
      {
        name: 'empty',
        scope: {
          type: 'percentage_rollout',
          value: 1,
        },
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  swapsSWAPS4780AbtestSwapHaptics: {
    name: 'swapsSWAPS4780AbtestSwapHaptics',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        name: 'control',
        scope: {
          type: 'percentage_rollout',
          value: 0,
        },
      },
      {
        name: 'treatment',
        scope: {
          type: 'percentage_rollout',
          value: 1,
        },
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  swapsSWAPS4784AbtestCTAButtonColor: {
    name: 'swapsSWAPS4784AbtestCTAButtonColor',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [],
    status: FeatureFlagStatus.Active,
  },

  swapsSWAPS4825AbtestChainValueOrder: {
    name: 'swapsSWAPS4825AbtestChainValueOrder',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [],
    status: FeatureFlagStatus.Active,
  },

  swapsSWAPS5010AbtestGaslessSwapRedesign: {
    name: 'swapsSWAPS5010AbtestGaslessSwapRedesign',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [],
    status: FeatureFlagStatus.Active,
  },

  swapsSWAPS5043AbtestFirstQuoteFlush: {
    name: 'swapsSWAPS5043AbtestFirstQuoteFlush',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        name: 'control',
        scope: {
          type: 'percentage_rollout',
          value: 0,
        },
      },
      {
        name: 'treatment',
        scope: {
          type: 'percentage_rollout',
          value: 1,
        },
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  swapsSWAPS5094AbtestQuickBuyEntrypoints: {
    name: 'swapsSWAPS5094AbtestQuickBuyEntrypoints',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        name: 'control',
        scope: {
          type: 'percentage_rollout',
          value: 0.05,
        },
      },
      {
        scope: {
          value: 1,
          type: 'percentage_rollout',
        },
        name: 'treatment_2',
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  swapsSWAPS5347AbtestImmediateFirstQuoteFetch: {
    name: 'swapsSWAPS5347AbtestImmediateFirstQuoteFetch',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        name: 'control',
        scope: {
          value: 0,
          type: 'threshold',
        },
      },
      {
        scope: {
          value: 1,
          type: 'threshold',
        },
        name: 'treatment',
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  swapsSWAPS5348AbtestYieldAfterFirstQuote: {
    name: 'swapsSWAPS5348AbtestYieldAfterFirstQuote',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        scope: {
          type: 'threshold',
          value: 0.5,
        },
        name: 'control',
      },
      {
        scope: {
          type: 'threshold',
          value: 1,
        },
        name: 'treatment',
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  swapsToMoney: {
    name: 'swapsToMoney',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  swapsToMoneyAsDefault: {
    name: 'swapsToMoneyAsDefault',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  telegram_login_enabled: {
    name: 'telegram_login_enabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  tempoConfig: {
    name: 'tempoConfig',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  tmcuActivityRedesignEnabled: {
    name: 'tmcuActivityRedesignEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.5.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  tmcuTransactionsRedesignEnabled: {
    name: 'tmcuTransactionsRedesignEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.5.0',
    },
    status: FeatureFlagStatus.Active,
  },

  tokenDetailsAdvancedCharts: {
    name: 'tokenDetailsAdvancedCharts',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '7.74.0',
    },
    status: FeatureFlagStatus.Active,
  },

  tokenDetailsChartSocialMarkers: {
    name: 'tokenDetailsChartSocialMarkers',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '8.24.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  tokenDetailsOhlcvWsIntegration: {
    name: 'tokenDetailsOhlcvWsIntegration',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '7.78.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  tokenDetailsTechnicalIndicators: {
    name: 'tokenDetailsTechnicalIndicators',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.1.0',
    },
    status: FeatureFlagStatus.Active,
  },

  tokenListItemV2AbtestVersioned: {
    name: 'tokenListItemV2AbtestVersioned',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '7.67.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  tokenListSecurityBadges: {
    name: 'tokenListSecurityBadges',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '7.76.0',
    },
    status: FeatureFlagStatus.Active,
  },

  tokenDetailsBrandRefresh: {
    name: 'tokenDetailsBrandRefresh',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '8.20.0',
    },
    status: FeatureFlagStatus.Active,
  },

  tradeTO880AbtestOnboardingInterestQuestion: {
    name: 'tradeTO880AbtestOnboardingInterestQuestion',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        scope: {
          type: 'percentage_rollout',
          value: 0,
        },
        name: 'control',
      },
      {
        scope: {
          type: 'percentage_rollout',
          value: 1,
        },
        name: 'treatment',
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  uiSlots: {
    name: 'uiSlots',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  vipProgramEnabled: {
    name: 'vipProgramEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '7.82.0',
    },
    status: FeatureFlagStatus.Active,
  },

  walletHomeOnboardingSteps: {
    name: 'walletHomeOnboardingSteps',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },
};

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Returns the production flag defaults in the raw API response format
 * (array of single-key objects), suitable for use by the E2E mock server.
 *
 * Only includes remote flags that are in production.
 *
 * @returns Array of `{ flagName: value }` objects matching the client-config API format
 */
export function getProductionRemoteFlagApiResponse(): Json[] {
  return Object.values(FEATURE_FLAG_REGISTRY)
    .filter((entry) => entry.type === FeatureFlagType.Remote && entry.inProd)
    .map((entry) => ({ [entry.name]: entry.productionDefault }));
}

/**
 * Returns production flag defaults as a flat key-value map.
 * This is the "resolved" format used in Redux state (after the controller
 * processes the API response).
 *
 * Useful for assertions in E2E tests.
 *
 * @returns Record of flag name to production default value
 */
export function getProductionRemoteFlagDefaults(): Record<string, Json> {
  const defaults: Record<string, Json> = {};
  for (const entry of Object.values(FEATURE_FLAG_REGISTRY)) {
    if (entry.type === FeatureFlagType.Remote && entry.inProd) {
      defaults[entry.name] = entry.productionDefault;
    }
  }
  return defaults;
}

/**
 * Gets a single registry entry by flag name.
 *
 * @param name - The flag identifier
 * @returns The registry entry, or undefined if not found
 */
export function getRegistryEntry(
  name: string,
): FeatureFlagRegistryEntry | undefined {
  return FEATURE_FLAG_REGISTRY[name];
}

/**
 * Returns all flag names in the registry.
 *
 * @returns Array of flag name strings
 */
export function getRegisteredFlagNames(): string[] {
  return Object.keys(FEATURE_FLAG_REGISTRY);
}

/**
 * Returns all registry entries matching the given status.
 *
 * @param status - The status to filter by
 * @returns Array of matching registry entries
 */
export function getRegistryEntriesByStatus(
  status: FeatureFlagStatus,
): FeatureFlagRegistryEntry[] {
  return Object.values(FEATURE_FLAG_REGISTRY).filter(
    (entry) => entry.status === status,
  );
}

/**
 * Returns all deprecated flags. Useful for tracking flags that need removal.
 *
 * @returns Array of deprecated registry entries
 */
export function getDeprecatedFlags(): FeatureFlagRegistryEntry[] {
  return getRegistryEntriesByStatus(FeatureFlagStatus.Deprecated);
}
