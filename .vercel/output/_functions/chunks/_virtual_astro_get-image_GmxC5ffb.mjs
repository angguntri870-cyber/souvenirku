import { a as getImage$1 } from './deterministic-string_BETPnhHn.mjs';
import './entrypoint_oOETPqO6.mjs';

const imageConfig = {"endpoint":{"route":"/_image/"},"service":{"entrypoint":"astro/assets/services/noop","config":{}},"dangerouslyProcessSVG":false,"domains":["i.pravatar.cc"],"remotePatterns":[],"responsiveStyles":false};
								Object.defineProperty(imageConfig, 'assetQueryParams', {
									value: undefined,
									enumerable: false,
									configurable: true,
								});
								const getImage = async (options) => await getImage$1(options, imageConfig);

export { getImage, imageConfig };
