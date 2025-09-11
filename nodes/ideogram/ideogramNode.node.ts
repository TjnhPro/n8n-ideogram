import type {
	IExecuteFunctions,
	INodeType,
	INodeTypeDescription
} from 'n8n-workflow';
import { NodeConnectionType,IHttpRequestOptions  } from 'n8n-workflow';
import FormData from 'form-data';

export class ideogramNode implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'ideogram Node',
		name: 'ideogramNode',
		icon: 'file:ideogram.svg',
		group: ['transform'],
		version: 1,
		description: 'Node demo gọi My API với Api-Key trong header',
		defaults: {
			name: 'ideogram Node',
		},
		inputs: [NodeConnectionType.Main],
		outputs: [NodeConnectionType.Main],

		// yêu cầu credentials
		credentials: [
			{
				name: 'ideogramApi',
				required: true,
			},
		],

		properties: [
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				options: [
                    { name: 'Edit', value: 'edit' },
                    { name: 'Generate',value: 'generate'},
                    { name: 'Reframe',value: 'reframe'},
                    { name: 'Remix',value: 'remix'},
                    { name: 'Replace background',value: 'replace-background'},
                    { name: 'Upscale',value: 'upscale'}
                ],
				default: 'generate',
				description: 'Endpoint bạn muốn gọi',
			},
            {
				displayName: 'Prompt',
				name: 'prompt',
				type: 'string',
				default: '',
                description: 'The prompt to use to generate the image',
                required: true,
				displayOptions: {
					show: {
						operation: ['generate','edit','remix','replace-background'],
					},
				},
			},
            {
				displayName: 'Aspect_ratio',
				name: 'aspect_ratio',
				type: 'options',
                options: [
                    { name: '1:1', value: '1x1' },
                    { name: '1:2', value: '1x2' },
                    { name: '1:3', value: '1x3' },
                    { name: '10:16', value: '10x16' },
                    { name: '16:10', value: '16x10' },
                    { name: '16:9', value: '16x9' },
                    { name: '2:1', value: '2x1' },
                    { name: '2:3', value: '2x3' },
                    { name: '3:1', value: '3x1' },
                    { name: '3:2', value: '3x2' },
                    { name: '3:4', value: '3x4' },
                    { name: '4:3', value: '4x3' },
                    { name: '4:5', value: '4x5' },
                    { name: '5:4', value: '5x4' },
                    { name: '9:16', value: '9x16' },
                ],
				default: '1x1',
                description: 'The aspect ratio to use for image generation, which determines the image\'s resolution. Cannot be used in conjunction with resolution. Defaults to 1x1.',

				displayOptions: {
					show: {
						operation: ['generate','remix'],
					},
				},
			},
             {
				displayName: 'Resolution',
				name: 'resolution',
				type: 'options',
                options: [
                    { name: '1024x1024', value: '1024x1024' },
                    { name: '1024x832', value: '1024x832' },
                    { name: '1024x896', value: '1024x896' },
                    { name: '1024x960', value: '1024x960' },
                    { name: '1088x768', value: '1088x768' },
                    { name: '1088x832', value: '1088x832' },
                    { name: '1088x896', value: '1088x896' },
                    { name: '1088x960', value: '1088x960' },
                    { name: '1120x896', value: '1120x896' },
                    { name: '1152x704', value: '1152x704' },
                    { name: '1152x832', value: '1152x832' },
                    { name: '1152x864', value: '1152x864' },
                    { name: '1152x896', value: '1152x896' },
                    { name: '1216x704', value: '1216x704' },
                    { name: '1216x768', value: '1216x768' },
                    { name: '1216x832', value: '1216x832' },
                    { name: '1248x832', value: '1248x832' },
                    { name: '1280x704', value: '1280x704' },
                    { name: '1280x768', value: '1280x768' },
                    { name: '1280x800', value: '1280x800' },
                    { name: '1312x736', value: '1312x736' },
                    { name: '1344x640', value: '1344x640' },
                    { name: '1344x704', value: '1344x704' },
                    { name: '1344x768', value: '1344x768' },
                    { name: '1408x576', value: '1408x576' },
                    { name: '1408x640', value: '1408x640' },
                    { name: '1408x704', value: '1408x704' },
                    { name: '1472x576', value: '1472x576' },
                    { name: '1472x640', value: '1472x640' },
                    { name: '1472x704', value: '1472x704' },
                    { name: '1536x512', value: '1536x512' },
                    { name: '1536x576', value: '1536x576' },
                    { name: '1536x640', value: '1536x640' },
                    { name: '512x1536', value: '512x1536' },
                    { name: '576x1408', value: '576x1408' },
                    { name: '576x1472', value: '576x1472' },
                    { name: '576x1536', value: '576x1536' },
                    { name: '640x1344', value: '640x1344' },
                    { name: '640x1408', value: '640x1408' },
                    { name: '640x1472', value: '640x1472' },
                    { name: '640x1536', value: '640x1536' },
                    { name: '704x1152', value: '704x1152' },
                    { name: '704x1216', value: '704x1216' },
                    { name: '704x1280', value: '704x1280' },
                    { name: '704x1344', value: '704x1344' },
                    { name: '704x1408', value: '704x1408' },
                    { name: '704x1472', value: '704x1472' },
                    { name: '736x1312', value: '736x1312' },
                    { name: '768x1088', value: '768x1088' },
                    { name: '768x1216', value: '768x1216' },
                    { name: '768x1280', value: '768x1280' },
                    { name: '768x1344', value: '768x1344' },
                    { name: '800x1280', value: '800x1280' },
                    { name: '832x1024', value: '832x1024' },
                    { name: '832x1088', value: '832x1088' },
                    { name: '832x1152', value: '832x1152' },
                    { name: '832x1216', value: '832x1216' },
                    { name: '832x1248', value: '832x1248' },
                    { name: '832x960', value: '832x960' },
                    { name: '864x1152', value: '864x1152' },
                    { name: '896x1024', value: '896x1024' },
                    { name: '896x1088', value: '896x1088' },
                    { name: '896x1120', value: '896x1120' },
                    { name: '896x1152', value: '896x1152' },
                    { name: '896x960', value: '896x960' },
                    { name: '960x1024', value: '960x1024' },
                    { name: '960x1088', value: '960x1088' },
                    { name: '960x832', value: '960x832' },
                    { name: '960x896', value: '960x896' },
                ],
				default: '512x1536',
                description: 'The resolutions supported for Ideogram 3.0',
                required: true,
				displayOptions: {
					show: {
						operation: ['reframe'],
					},
				},
			},
            {
				displayName: 'Rendering_speed',
				name: 'rendering_speed',
				type: 'options',
                options: [
                    { name: 'QUALITY', value: 'QUALITY' },
                    { name: 'TURBO', value: 'TURBO' },
                    { name: 'DEFAULT', value: 'DEFAULT' },
	            ],
				default: 'DEFAULT',
				displayOptions: {
					show: {
						operation: ['generate','edit','remix','reframe','replace-background'],
					},
				},
			},
            {
				displayName: 'Magic_prompt',
				name: 'magic_prompt',
				type: 'options',
                options: [
                    { name: 'AUTO', value: 'AUTO' },
                    { name: 'ON', value: 'ON' },
                    { name: 'OFF', value: 'OFF' },
	            ],
				default: 'AUTO',
				displayOptions: {
					show: {
						operation: ['generate','edit','remix','replace-background','upscale'],
					},
				},
			},
            {
				displayName: 'Style_type',
				name: 'style_type',
				type: 'options',
                options: [
                    { name: 'AUTO', value: 'AUTO' },
                    { name: 'DESIGN', value: 'DESIGN' },
                    { name: 'FICTION', value: 'FICTION' },
                    { name: 'GENERAL', value: 'GENERAL' },
                    { name: 'REALISTIC', value: 'REALISTIC' },
                ],
				default: 'AUTO',
				displayOptions: {
					show: {
						operation: ['generate','edit','remix','replace-background'],
					},
				},
			},
            {
				displayName: 'Num_images',
				name: 'num_images',
				type: 'number',
                typeOptions: {
                    maxValue: 8,
                    minValue: 1
                },
				default: 1,
                required: true,
				displayOptions: {
					show: {
						operation: ['generate','edit','remix','reframe','replace-background','upscale'],
					},
				},
			},
            {
                displayName: 'File Image',
                name: 'binaryimage',
                type: 'string',
                default: 'image',
                typeOptions: {
                    binaryData: true,
                },
                description: 'The image being edited (max size 10MB); only JPEG, WebP and PNG formats are supported at this time',
                required: true,
				displayOptions: {
					show: {
						operation: ['edit','remix','reframe','replace-background','upscale'],
					},
				},
            },
            {
                displayName: 'File Mask',
                name: 'binarymask',
                type: 'string',
                default: 'mask',
                typeOptions: {
                    binaryData: true,
                },
                description: 'A black and white image of the same size as the image being edited (max size 10MB). Black regions in the mask should match up with the regions of the image that you would like to edit; only JPEG, WebP and PNG formats are supported at this time.',
                required: true,
				displayOptions: {
					show: {
						operation: ['edit'],
					},
				},
            },
		],
	};

	async execute(this: IExecuteFunctions) {
        const items = this.getInputData();
        const returnData = [];

        const credentials = await this.getCredentials('ideogramApi') as { apiKey: string };

        for (let i = 0; i < items.length; i++) {
            const baseUrl = 'https://api.ideogram.ai';
            const operation = this.getNodeParameter('operation', i) as string;

            let endpoint = '';
            const formData = new FormData();

            //get property
            const prompt = this.getNodeParameter('prompt', i,null)  as string | null;
            const  aspect_ratio = this.getNodeParameter('aspect_ratio', i ,null)  as string | null;
            const rendering_speed = this.getNodeParameter('rendering_speed', i ,null)  as string | null;
            const magic_prompt = this.getNodeParameter('magic_prompt', i ,null)  as string | null;
            const num_images = this.getNodeParameter('num_images', i ,null)  as number | null;
            const style_type = this.getNodeParameter('style_type', i ,null)  as string | null;
            const resolution = this.getNodeParameter('resolution', i,null)  as string | null;

            // ---- GENERATE ----
            if (operation === 'generate') {
                endpoint = '/v1/ideogram-v3/generate';

                if(prompt) formData.append('prompt',prompt);
                if(aspect_ratio) formData.append('aspect_ratio',aspect_ratio);
                if(rendering_speed) formData.append('rendering_speed',rendering_speed);
                if(magic_prompt) formData.append('magic_prompt',magic_prompt);
                if(num_images) formData.append('num_images',num_images);
                if(style_type) formData.append('style_type',style_type);
            }

            // ---- REFRAME ----
            if (operation === 'reframe') {
                endpoint = '/v1/ideogram-v3/reframe';

                const imageProp = this.getNodeParameter('binaryimage', i) as string;
                const binaryImage = this.helpers.assertBinaryData(i, imageProp);
                const bufferImage = await this.helpers.getBinaryDataBuffer(i, imageProp);

                formData.append('image', bufferImage, { filename: binaryImage.fileName, contentType: binaryImage.mimeType });
                if(resolution) formData.append('resolution',resolution);
                if(num_images) formData.append('num_images',num_images);
                if(rendering_speed) formData.append('rendering_speed',rendering_speed);
            }

            // ---- REMIX ----
            if (operation === 'remix') {
                endpoint = '/v1/ideogram-v3/remix';

                const imageProp = this.getNodeParameter('binaryimage', i) as string;
                const binaryImage = this.helpers.assertBinaryData(i, imageProp);
                const bufferImage = await this.helpers.getBinaryDataBuffer(i, imageProp);

                formData.append('image', bufferImage, { filename: binaryImage.fileName, contentType: binaryImage.mimeType });

                if(prompt) formData.append('prompt',prompt);
                if(aspect_ratio) formData.append('aspect_ratio',aspect_ratio);
                if(rendering_speed) formData.append('rendering_speed',rendering_speed);
                if(magic_prompt) formData.append('magic_prompt',magic_prompt);
                if(num_images) formData.append('num_images',num_images);
                if(style_type) formData.append('style_type',style_type);
            }


            // ---- EDIT ----
            if (operation === 'edit') {
                endpoint = '/v1/ideogram-v3/edit';

                const imageProp = this.getNodeParameter('binaryimage', i) as string;
                const binaryImage = this.helpers.assertBinaryData(i, imageProp);
                const bufferImage = await this.helpers.getBinaryDataBuffer(i, imageProp);

                const maskProp = this.getNodeParameter('binarymask', i) as string;          
                const binaryMask = this.helpers.assertBinaryData(i, maskProp);            
                const bufferMask = await this.helpers.getBinaryDataBuffer(i, maskProp);

                formData.append('image', bufferImage, { filename: binaryImage.fileName, contentType: binaryImage.mimeType });
                formData.append('mask', bufferMask, { filename: binaryMask.fileName, contentType: binaryMask.mimeType });

                if(prompt) formData.append('prompt',prompt);
                if(magic_prompt) formData.append('magic_prompt',magic_prompt);
                if(num_images) formData.append('num_images',num_images);
                if(rendering_speed) formData.append('rendering_speed',rendering_speed);
                if(style_type) formData.append('style_type',style_type);
            }

            // ---- REPLACE BACKGROUND ----
            if (operation === 'replace-background') {
                endpoint = '/v1/ideogram-v3/replace-background';

                const imageProp = this.getNodeParameter('binaryimage', i) as string;
                const binaryImage = this.helpers.assertBinaryData(i, imageProp);
                const bufferImage = await this.helpers.getBinaryDataBuffer(i, imageProp);

                formData.append('image', bufferImage, { filename: binaryImage.fileName, contentType: binaryImage.mimeType });
                if(prompt) formData.append('prompt',prompt);
                if(magic_prompt) formData.append('magic_prompt',magic_prompt);
                if(num_images) formData.append('num_images',num_images);
                if(rendering_speed) formData.append('rendering_speed',rendering_speed);
            }

            // ---- UPSCALE ----
            if (operation === 'upscale') {
                endpoint = '/upscale';

                const imageProp = this.getNodeParameter('binaryimage', i) as string;
                const binaryImage = this.helpers.assertBinaryData(i, imageProp);
                const bufferImage = await this.helpers.getBinaryDataBuffer(i, imageProp);

                formData.append('image_file', bufferImage, { filename: binaryImage.fileName, contentType: binaryImage.mimeType });
                formData.append('image_request',{
                    magic_prompt_option: magic_prompt,
                    num_images: num_images
                });
            }

            // ---- Tạo request ----
            const options :IHttpRequestOptions = {               
                url: `${baseUrl}${endpoint}`,
                headers: {
                    'Api-Key': credentials.apiKey,
                    'Content-Type': 'multipart/form-data',
                    ...formData.getHeaders()
                },
                method: 'POST',
                body:formData.getBuffer()      
            };
             
            try{
                const response = await this.helpers.httpRequest(options);
                returnData.push({ json: response });
            }
            catch (error){
                this.logger.error('Request failed', { error });
                throw new Error(`HTTP Request failed: ${error.message}`);
            }
        }

        return this.prepareOutputData(returnData);
    }
}
