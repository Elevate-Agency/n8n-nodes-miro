import { ICredentialType, INodeProperties, Icon } from 'n8n-workflow';

export class MiroOAuth2Api implements ICredentialType {
	name = 'miroOAuth2Api';
	extends = ['oAuth2Api'];
	displayName = 'Miro OAuth2 API';
	documentationUrl = 'https://developers.miro.com/docs/getting-started-with-oauth';
	// Miro's own logo file ships two colours: Basic/Dark #050038 and Sunglow #FFD02F.
	// The navy mark reads on n8n's light canvas, the yellow one on the dark canvas.
	icon: Icon = { light: 'file:icons/miro.svg', dark: 'file:icons/miro.dark.svg' };
	properties: INodeProperties[] = [
		{
			displayName: 'Grant Type',
			name: 'grantType',
			type: 'hidden',
			default: 'authorizationCode',
		},
		{
			displayName: 'Authorization URL',
			name: 'authUrl',
			type: 'hidden',
			default: 'https://miro.com/oauth/authorize',
		},
		{
			displayName: 'Access Token URL',
			name: 'accessTokenUrl',
			type: 'hidden',
			default: 'https://api.miro.com/v1/oauth/token',
		},
		{
			// Miro does not accept a scope parameter on the authorize URL: permissions are
			// granted in the Miro app settings ("Permissions" page), not requested per flow.
			displayName: 'Scope',
			name: 'scope',
			type: 'hidden',
			default: '',
		},
		{
			displayName: 'Auth URI Query Parameters',
			name: 'authQueryParameters',
			type: 'hidden',
			default: '',
		},
		{
			displayName: 'Authentication',
			name: 'authentication',
			type: 'hidden',
			default: 'body',
		},
	];
}
