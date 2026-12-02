import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as path from 'path';
import { Configuration, PlaidApi, PlaidEnvironments } from 'plaid';
import { SIMULATED_PLAID_ENV, SimulatedPlaid } from './SimulatedPlaid';

export const PLAID_CLIENT = 'PLAID_CLIENT';

@Module({
  providers: [
    {
      provide: PLAID_CLIENT,
      useFactory: (configService: ConfigService) => {
        // Test mode: the bank is simulated and nothing reaches Plaid.
        if (configService.get('plaid.env') === SIMULATED_PLAID_ENV) {
          return new SimulatedPlaid(
            configService.get('plaid.simulatedDir') ||
              path.resolve(process.cwd(), '../../.local/simulated-bank'),
          ) as unknown as PlaidApi;
        }
        const configuration = new Configuration({
          basePath: PlaidEnvironments[configService.get('plaid.env')],
          baseOptions: {
            headers: {
              'PLAID-CLIENT-ID': configService.get('plaid.clientId'),
              'PLAID-SECRET': configService.get('plaid.secret'),
              'Plaid-Version': '2020-09-14',
            },
          },
        });
        return new PlaidApi(configuration);
      },
      inject: [ConfigService],
    },
  ],
  exports: [PLAID_CLIENT],
})
export class PlaidModule {}
