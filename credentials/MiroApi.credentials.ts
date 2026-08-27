import {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
	Icon,
} from 'n8n-workflow';

export class MiroApi implements ICredentialType {
	name = 'miroApi';
	displayName = 'Miro API';
	documentationUrl = 'https://developers.miro.com/docs/getting-started-with-oauth';
	// Miro's own logo file ships two colours: Basic/Dark #050038 and Sunglow #FFD02F.
	// The navy mark reads on n8n's light canvas, the yellow one on the dark canvas.
	icon: Icon = { light: 'file:icons/miro.svg', dark: 'file:icons/miro.dark.svg' };
	properties: INodeProperties[] = [
		{
			displayName: 'Miro Access Token',
			name: 'miroAccessToken',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description:
				'Access token of your Miro app installation. Create an app in Miro (Profile settings, Your apps), then use "Install app and get OAuth token"',
		},
	];

	// NOTE: Content-Type is deliberately NOT set here. The node performs multipart/form-data
	// uploads for 5 operations, and the HTTP layer must set that header with its own boundary.
	// Content-Type is set per request, only when a JSON body is present.
	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Accept: 'application/json',
				Authorization: '=Bearer {{$credentials.miroAccessToken}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			method: 'GET',
			baseURL: 'https://api.miro.com',
			url: '/v2/boards',
			qs: { limit: 1 },
		},
	};
}
