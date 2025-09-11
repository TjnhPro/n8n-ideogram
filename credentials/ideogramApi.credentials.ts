import {
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class ideogramApi implements ICredentialType {
	name = 'ideogramApi'; // dùng trong node
	displayName = 'Ideogram API';
	documentationUrl = 'https://developer.ideogram.ai'; // có thể để trống hoặc link docs
    
	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: {
				password: true, // ẩn khi nhập
			},
			default: '',
		},
	];
}
