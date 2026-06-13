import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { apIsDescription } from './resources/ap-is';

export class ApisetuGovAiimspatna implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Apisetu Gov Aiimspatna',
                name: 'N8nDevApisetuGovAiimspatna',
                icon: { light: 'file:./apisetu-gov-aiimspatna.svg', dark: 'file:./apisetu-gov-aiimspatna.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'AIIMS Patna, formerly JPNAIIMS, is a public medical college and research institute in Phulwar.',
                defaults: { name: 'Apisetu Gov Aiimspatna' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevApisetuGovAiimspatnaApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "AP Is",
					"value": "AP Is",
					"description": ""
				}
			],
			"default": ""
		},
		...apIsDescription
                ],
        };
}
