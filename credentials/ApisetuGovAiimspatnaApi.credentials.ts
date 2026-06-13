import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovAiimspatnaApi implements ICredentialType {
        name = 'N8nDevApisetuGovAiimspatnaApi';

        displayName = 'Apisetu Gov Aiimspatna API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovAiimspatna/apisetu-gov-aiimspatna.svg', dark: 'file:../nodes/ApisetuGovAiimspatna/apisetu-gov-aiimspatna.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/aiimspatna/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/aiimspatna/v3',
                        description: 'The base URL of your Apisetu Gov Aiimspatna API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
