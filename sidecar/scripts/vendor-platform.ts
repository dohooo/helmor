import { targetTripleFromEnv } from "../../scripts/build-platform.js";

export type DarwinArch = "arm64" | "x64";
export type ReleaseArch = "arm64" | "amd64";

export interface TargetInfo {
	/** Target OS — Windows/Linux change archive formats, `.exe` suffixes, naming. */
	os: "darwin" | "windows" | "linux";
	arch: DarwinArch;
	/** `@anthropic-ai/claude-code-darwin-<arch>` is the platform sub-package. */
	claudeCodePkg: string;
	/** claude-code npm tarball suffix: `darwin-arm64` / `darwin-x64`. */
	claudeCodeNpmSuffix: string;
	/** `@openai/codex-darwin-<arch>` is the npm optional-dep package. */
	codexPkg: string;
	/** Target triple inside the codex platform package. */
	codexTriple: string;
	/** Codex npm tarball suffix: `darwin-arm64` / `darwin-x64`. */
	codexNpmSuffix: string;
	/** `opencode-darwin-<arch>` is the npm optional-dep package. */
	opencodePkg: string;
	/** opencode npm tarball suffix: `darwin-arm64` / `darwin-x64`. */
	opencodeNpmSuffix: string;
	/** `gh` release naming: `arm64` / `amd64`. */
	ghArch: ReleaseArch;
	/** `glab` release naming: `arm64` / `amd64`. */
	glabArch: ReleaseArch;
	/** `cloudflared` release naming: `arm64` / `amd64`. */
	cloudflaredArch: ReleaseArch;
}

export interface ArchivePlan {
	slug: string;
	archiveName: string;
	url: string;
	sha256: string;
}

export const GH_VERSION = "2.95.0";
export const GH_SHA256 = {
	arm64: "3677f9c27965825f9c7d50395473c134edaea4b484373ef6b25de653570a0489",
	amd64: "985707e9ac60c95ed51cddd808c338b481abe69fffa77e9d6547c3750045f77e",
} as const;

// Linux assets share the macOS amd64 release naming but not its bytes: these
// come from `gh_<ver>_checksums.txt` in the same release.
export const GH_LINUX_SHA256 = {
	amd64: "25d1e4729e8808c9ed3d613e96ebd3f3e44446f2d368c89d878a71a36ddb3d8c",
} as const;

export const GLAB_VERSION = "1.103.0";
export const GLAB_SHA256 = {
	arm64: "fea5a07e6b41dfd04585c1ba08deaf95cd7e9b320a86d056f65415e254732fe3",
	amd64: "c32fb1df724bc3cee2da828b24e19a3f518f4b4d382410984eb4a415498284da",
} as const;

export const GLAB_LINUX_SHA256 = {
	amd64: "6264d0de9e3b8f8bcafd368dfeaa19948ae680372a206b0b21038b1daabfaf58",
} as const;

export const CLOUDFLARED_VERSION = "2026.6.1";
export const CLOUDFLARED_SHA256 = {
	arm64: "f6d4c439c6c782b83264951d327989ce5e23373acc5942b872411601fedb020d",
	amd64: "d7a66b525fe76820da6e5406611b61e48b40de682368ac00454d9158f085be4b",
} as const;

export const CODEX_SHA256: Readonly<
	Record<string, { arm64: string; x64: string }>
> = {
	"0.130.0": {
		arm64: "f6fef2ceee8977079ad3b3296b4c14c2707934e6b4ec1aa1a32d6e512196b12d",
		x64: "21f161ffd79fab88c5bd91e40d14c894fe6d4ad61ea4ebc80d4fcf20130960c2",
	},
	"0.134.0": {
		arm64: "82c8bd152cdfb8175fd03d1d18ac0f8cddce22a7e68164572c107f628b0d8b7c",
		x64: "fd518e72bb6f77d2183799b0be00e77d8cc1b465c06e7e129f69028218259a64",
	},
	"0.139.0": {
		arm64: "ef8fc3766c3930b52ca95e54ee5486569e24327d71bc10e796fad3ace4920fab",
		x64: "b70305a6b03113e48e73d37a1653123d30d20d1287ecebd1ecb75993c22ea78c",
	},
	"0.142.0": {
		arm64: "775a564ea8a15a2959cd2bd5c5540ded68e35af2aa246f7d7e3e87b7a530aaae",
		x64: "34a6e122ce6ce810f3f4dda43592d8f294f0722aa836809f2ed320b7b19b04a6",
	},
	"0.142.4": {
		arm64: "3c11cfcf3bd46771421ba820a224c856b1167d094715d26f1da55f47c7b8726c",
		x64: "27c89c8f8c682e8d7db72919186b0fed4bb45c947500b5a77e05d7bed89d0b9c",
	},
	"0.142.5": {
		arm64: "51f8db517b93a086e8bca7a108cac81a313a6eebcfb3336ca105bae49f11776c",
		x64: "f3ef09ed3e5f3140888210109a725e0502922b34da18a9dd00c5581d5015d4f9",
	},
	"0.144.0": {
		arm64: "cb744fdc070465597c58d058bf11d04b4c8ed35952e4d9ce3beeca9216d8580d",
		x64: "fdd8158fdd0088fe577f2811b8f09b01be09907a0d63bbd8b3a658e4ee96dda0",
	},
	"0.144.3": {
		arm64: "d9779cc540a5dbe9ee7cf62bd2848962c26b8d5b6fbcbbb1389ccd0ff84fdb24",
		x64: "8c2733ac55cdc9d0b69f20130fda68aea69373bea3da5f28f8edbf5b2a811e59",
	},
	"0.144.4": {
		arm64: "5263018fad27784e1ee3ebfaa3aae0a3bbf0edd9190068b09db9fbf28cbfa48e",
		x64: "6cf286232e98fe9dd0b92171442ecc44d533113a4cb998356ae59de9f7dd780c",
	},
	"0.144.5": {
		arm64: "2931f22a00e1b52a95416a97db0be3beeb4020924f04eab0d3313f02d0400343",
		x64: "c0b8dae311275c3441a6dae84d1562035d0118945f58ab7288603a11ed7b0655",
	},
	"0.144.6": {
		arm64: "671d58a58cd2058345b9d9e4a969bb69937e50c7c1cd57c6061ed674dc92f94b",
		x64: "6f1cdab2dd23beb5bfdb82a7d4ff5bb8c33f29af5d1019778b18584ea7c53165",
	},
	"0.145.0": {
		arm64: "53ff1055d35ca3dc964e8bedc2431e46c00608f7c8e145b222122648a7a4e3e8",
		x64: "642f0d23f13240526e306e7b9e8e1de2c0b251330b07ee25999bb6078b6401af",
	},
};

export const CLAUDE_CODE_SHA256: Readonly<
	Record<string, { arm64: string; x64: string }>
> = {
	"2.1.139": {
		arm64: "ed9a4c64c8b5374da8389ff6aa4b58fce7a792f90ef2261a14445d9082a80799",
		x64: "71d18ce1d457f37b427bdcb5933424c83bf22b39b2b7628415028585b832fe6c",
	},
	"2.1.154": {
		arm64: "2394afa765253caaac8cb030c7954650c4052b537aacc664c634d6397bed064a",
		x64: "95643be424f07808e7b67195695191b05d0edc6ad7c3c274424dfb062c875fb5",
	},
	"2.1.170": {
		arm64: "95d699dd2f03827e95286fe854999d42e3d0bfeec37af88c5bf49908ee56aa53",
		x64: "f3e63255173dc3a9fcaa4cbe945b87454c8530e5d245affcd5b207b20c3e8bb0",
	},
	"2.1.173": {
		arm64: "f9fbce58073a202963872c78a69ade5dae679ff4318b7b1c0bccea8b42df1953",
		x64: "cd44b111c2d767c8fc01e2af7a44f5ca54219c115e3533d0e7e2d19397e8cf9a",
	},
	"2.1.186": {
		arm64: "80468642f9984690294d45bb1bdf9e7c6d99c57a1a0fdda42a306fb3b4ce83b4",
		x64: "26b0043739a2fad6ad042f6aaabd8a878167e4bf7c7a7e2ab28af20cc9532570",
	},
	"2.1.191": {
		arm64: "4abdd760857cc2f48d79e2c23dbef82b27369ce13840dab977c33e53608b56ee",
		x64: "d33fc94637a6524dfe986d5d895c76b9d80f4c1554315ca20c1c57d8bc5ea35c",
	},
	"2.1.197": {
		arm64: "f5a7b05f69c3ab84c224be287c1859781f7abf77c08dff48fb100efffa76be6e",
		x64: "8b70562c29fcc6b0b521106125b08a9e012a6cd05d5c7b87b0314f0ad3dae2b1",
	},
	"2.1.202": {
		arm64: "18faddfb6b9ef208a727bfe5bc5e01f53892d8fa2fb0d473c4ce98532f360372",
		x64: "81a7fc473545a52e7775bc0c39cd5a2878443266a97850baa6048961c25c31a0",
	},
	"2.1.205": {
		arm64: "2491465de769953037bb8fd315aafecbe3607325b1fb07efbae4ca7bd5540b28",
		x64: "bb6ae310787ca341ff6cef1e95ba9e610082ef5ce5bc1ed88893207800b0970b",
	},
	"2.1.207": {
		arm64: "49559d5e1debf69b52289ac867faaa64efcfd7c47810fca347fa0697e578153c",
		x64: "6302286147ea0abfe9ac632b665a76820ea11e54328101c7f4e13767ca0046dc",
	},
	"2.1.210": {
		arm64: "b9236e01dbeaed510aeee243696e80cd7c66ecccd8bc03aa83a03e2696912334",
		x64: "8c3c628628ef8c25fd401e4b6f25eefadcf2285a09f68d6be02173a4260a781d",
	},
	"2.1.211": {
		arm64: "df2dae92225ee07170e466ce4aa8a14d9eadd9db84d1cfd7adc9f3f2a9106e3b",
		x64: "acc8c9452f27748f4a0c9aaf4543834bdf026801d848ee0566e19ee3e2ec3267",
	},
	"2.1.212": {
		arm64: "f4f9c250374bb79b3569e4912a7aea4476372ddad5c1e2491f0fcb25c68080cc",
		x64: "259fda74f0cf24aa4ea0b6746c6740bd9803c2822309179d5b02572b95e4848e",
	},
	"2.1.214": {
		arm64: "063331d0cf00f73f21a2f94d779788c1a1ce783d2f11286a2b5fc77cfaaba6bb",
		x64: "2ae460168deef91ebd13ab71f58b060173e44d84484d8b7bc546544b045d910b",
	},
	"2.1.215": {
		arm64: "b5dd6a135c96957dae232218c4ae5b04328a788f8c509202c92a2fec550601b2",
		x64: "2a589f44e9d3def29e3977e804cc32f55f6643e553d2cf190a9378760f92e378",
	},
	"2.1.217": {
		arm64: "748221efe210b823b85cbf4225206519c014408a2f80174aa7156fc2a873c7b5",
		x64: "b35a5c2b892ce774a6c71c156fbc50db1629908929b1332f9d881eb5965502ef",
	},
	"2.1.219": {
		arm64: "36a0a1e56ac982f3122c88fc836f69a9d139975ceb9b5ddf44e2b01f75998bda",
		x64: "970f8f3c79063f0dae7e42fe7876c14e2c704764409cf814bb21b48a068c4dc8",
	},
};

// Linux tarballs carry their own bytes, so their SHAs cannot reuse the macOS
// table. Keyed `version → arch`; add a version here when the dependency bumps.
export const CLAUDE_CODE_LINUX_SHA256: Readonly<
	Record<string, { x64: string }>
> = {
	"2.1.219": {
		x64: "4faa88f49c8d4de1a6089c6208f8f9c5b0392597cabed0a553d608aae0097aa7",
	},
};

export const CODEX_LINUX_SHA256: Readonly<Record<string, { x64: string }>> = {
	"0.145.0": {
		x64: "11239480f8e3efd1430f23bbe91c1a397856b8bbe6185ccbaee2382d25e03df2",
	},
};

export const OPENCODE_LINUX_SHA256: Readonly<Record<string, { x64: string }>> =
	{
		"1.18.4": {
			x64: "3101f70e9bd115354c183f11821a5936afd92be0873c2cbb85dd37bcd52a6fd3",
		},
	};

export const OPENCODE_SHA256: Readonly<
	Record<string, { arm64: string; x64: string }>
> = {
	"1.16.2": {
		arm64: "2103383d7562c1783cb66d63d31630ff90448d1ade90f8a187778d18c4b9ee5f",
		x64: "1be1b4ff8874f0f0848e88bf4de3943a4fff3a51c8b2a75c910fb7f710e7cd03",
	},
	"1.17.3": {
		arm64: "773317f1225f8918d819dbaf3d1125a3b3cc585ab1e982b3fdd7881844a212ca",
		x64: "16a79dc881910fe6769a074b458e2a809ba94547f437506be2daabdcad9e1317",
	},
	"1.17.9": {
		arm64: "26dd73a727e3f1a4d090f07b61e5d2a5e43049f68fa71092ec529e77367dc9ad",
		x64: "9e3370d2de5d424f5223d964b41a71905b6f2f19e6c68f9574dc373674ac2c53",
	},
	"1.17.10": {
		arm64: "8837811a5bb35b9a52bfe6e943f7881b95bcfa4a7444a5292181fb651ef9f18e",
		x64: "48242614bb5b551bc854f8eff2992cd808c11be7454544c4e69e7a2dbd0f637a",
	},
	"1.17.11": {
		arm64: "77e58d109987351dc0283c7c2df561328c8c9a42af99a529dd016be8da9e56f5",
		x64: "ed5ea40abc3af12d885f6055ddaadd87028c1ad3c1f42faf38de5d69a06c8876",
	},
	"1.17.12": {
		arm64: "76462e5cd3da58f7e239870a56ba1915425edc107a0f816a48774b548a9978e3",
		x64: "51a7c7022ed9bc9c73136e2b47970e5bfbbe8c398d2a53893b34322884a678c3",
	},
	"1.17.14": {
		arm64: "4082d795390892d9512e5694caba575e15eef97145653d6f999a5152301fa761",
		x64: "6e38a0b307895554086e6c02a19670a02f849b975b954920225d742a337dc5b6",
	},
	"1.17.18": {
		arm64: "6fb43e2d8728fa0e2a590d49c45c63489ecda33a6ed4e7064c34b06b0df5081d",
		x64: "2192df6595f2f8441ef1b6bee7a63d81c0211b4889cfe34de868c6741ec5cdb2",
	},
	"1.18.2": {
		arm64: "b4c2e9af82685bbabfe3d138a9d3254a29484079a39d23ad30db4bcc6a933287",
		x64: "114e3441cb8556f9dc75fb63999c7dcb2e099fc08d97acaff57a3c940d099c1c",
	},
	"1.18.3": {
		arm64: "598f404a27676f35b9bf82e93a31b2ac04e3ad9a69e7a7d585c520835b3e119e",
		x64: "7075e02bdaa3fad0f1953c5841b68cd46628897437de476eacaa4d5e34c96a19",
	},
	"1.18.4": {
		arm64: "3c88c3e098a14cd02283376ed49b7134e6ee99bc2ba95f949c3dc596711e6cae",
		x64: "46a7af2c1e2b086778f6a1e1f89e89313aadab4cc9f02bf93fbad02a4391c19f",
	},
};

// Kimi Code CLI ships per-platform native binaries (Node SEA) as zip release
// assets on GitHub — NOT npm sub-packages — so it's staged like gh/glab from a
// release URL rather than from node_modules. Bumping: pull each platform's
// SHA256 from the release's `*.zip.sha256` sidecar (or the GitHub asset
// `digest`) and wipe sidecar/.bundle-cache. Keyed `version → platformSlug`.
export const KIMI_VERSION = "0.29.1";
export const KIMI_SHA256: Readonly<Record<string, Record<string, string>>> = {
	"0.19.1": {
		"darwin-arm64":
			"8661832e04cd7dbfb81ed8dff02bb39c35cf38378cc8aedb0a912903b99bfae0",
		"darwin-x64":
			"eb967963d080b4744873517e9348f59ecc2db44eabc98c7a5fc3b3ed46a1e669",
		"win32-arm64":
			"28cf285e41c8131458accdcf85928dc7ae4e0b1bcfb3d721d038de878ab8fc48",
		"win32-x64":
			"ab494beb5f168bcdc0f66552ad4d6fef68566a655452262ac7800fef550319fe",
	},
	"0.19.2": {
		"darwin-arm64":
			"449d32d4010c57cfaa5987961840b36bc21c84314489bc602e38766dcc3d22cc",
		"darwin-x64":
			"f9f872544dd7a7de8b2a6a89068e3cf13da47fecfd668782a5cda3a78033a85d",
		"win32-arm64":
			"58c947886ad4aacf7604bf5f35abf161d77dcbd050900170c4fd49da9234865c",
		"win32-x64":
			"6967aca6daa7a61ea1601e1bc0a64cc22512a6f449b4cabd5a08fa1f1ffb4dda",
	},
	"0.20.3": {
		"darwin-arm64":
			"8d49227050498a23f11ce660c622e4be94d2a07f22950bb277269f951530ed87",
		"darwin-x64":
			"8152a43d7a2208b5ee9a1aab7b1344082df6df49ed4ed66156a2fa356b9ea396",
		"win32-arm64":
			"270e44215fb89112135dfb8bbbbe54beb1269031ca20311b4cc4d9a5b267b35a",
		"win32-x64":
			"fbd2c89b61cfd48474f99aeaee536b3f34c1da3879588dbd1150f80b34064535",
	},
	"0.21.0": {
		"darwin-arm64":
			"9a20e6680de77cacdeacd768877e0ddf2e04553d305f82fb989719389c243beb",
		"darwin-x64":
			"6559c2392f268bc1ad437cbbc20ab02a898f44bb6e8db970b6ff833eca2b64b7",
		"win32-arm64":
			"65c410c38e193c4c99da6b64a536440ea5896796995e7963fa7911cdcb2580d2",
		"win32-x64":
			"b6e875f1fcd7967713f0b99c040c72b853962d1e7f88377e6125478b79e5999d",
	},
	"0.29.1": {
		"darwin-arm64":
			"0f2ff623a88eab6edfef131c2663ca312de5af81c7e30a8830bd6d566bbe78cb",
		"darwin-x64":
			"f83e86d32c27370e5dedbb0a75fc4340d8da5cb8fbe5e4e06a51de66615284a0",
		"win32-arm64":
			"269559f980a0d64a14e58df00187ea5f6711312fb395335eaa01de2b9da11a22",
		"win32-x64":
			"f1447930a2d5422ae15bb0c73a7a5fba5fdb679beecf162cc460439785014310",
	},
};

export const LLAMA_VERSION = "b9763";
export const LLAMA_SHA256: Readonly<{ arm64: string; x64: string }> = {
	arm64: "7706d1a7630218a3665d8c2d680bb54ab7f101896e9c45caaf5676ef4ce2e2d0",
	x64: "8ce3ef62326d1359958352e56c4926d57ef4345b87b44b16fba263a4f66ef4e3",
};

// Node runtime that runs the cursor worker. Pinned to the Node 24 line to match
// the bundled worker runtime and to satisfy @cursor/sdk's engines floor
// (>=22.13). Since @cursor/sdk 1.0.19 the SDK's SQLite store uses Node's
// built-in `node:sqlite` (stable + unflagged on Node 24) instead of a native
// sqlite3 addon, so there is no Node↔native-addon ABI concern. Bumping: pull
// SHA256 from https://nodejs.org/dist/v$VER/SHASUMS256.txt and wipe
// sidecar/.bundle-cache.
export const NODE_VERSION = "24.17.0";
export const NODE_SHA256: Readonly<{
	darwin: Record<DarwinArch, string>;
	windows: Record<DarwinArch, string>;
	linux: Record<"x64", string>;
}> = {
	darwin: {
		arm64: "4fc3266a3702eebc39cc37661cf4eeceeade307e242ab64e4d7ce7949197e11f",
		x64: "80da552fe037290cb130e9dea590f5eeeb7aa450636f0c89ab41415511c1ec27",
	},
	windows: {
		arm64: "4957712f67fce55779cc794d9b4df9e0e802a18c841ad5a4e42f17be490e634d",
		x64: "f2aa33b35b75aca5f3f7b85675a6f6423201053e9381911e64961f3bda2528ab",
	},
	linux: {
		x64: "e0472427aa791ad80bdc426ff7cc73cdd28ed0f616d1ff9689a23a7f47f1265f",
	},
} as const;

export function nodeArchivePlan(target: TargetInfo): ArchivePlan {
	const platform =
		target.os === "windows"
			? "win"
			: target.os === "linux"
				? "linux"
				: "darwin";
	const ext = target.os === "windows" ? "zip" : "tar.gz";
	const slug = `node-v${NODE_VERSION}-${platform}-${target.arch}`;
	return {
		slug,
		archiveName: `${slug}.${ext}`,
		url: `https://nodejs.org/dist/v${NODE_VERSION}/${slug}.${ext}`,
		sha256:
			target.os === "linux"
				? NODE_SHA256.linux[target.arch as "x64"]
				: NODE_SHA256[target.os][target.arch],
	};
}

const TARGETS: Readonly<Record<DarwinArch, TargetInfo>> = {
	arm64: {
		os: "darwin",
		arch: "arm64",
		claudeCodePkg: "@anthropic-ai/claude-code-darwin-arm64",
		claudeCodeNpmSuffix: "darwin-arm64",
		codexPkg: "@openai/codex-darwin-arm64",
		codexTriple: "aarch64-apple-darwin",
		codexNpmSuffix: "darwin-arm64",
		opencodePkg: "opencode-darwin-arm64",
		opencodeNpmSuffix: "darwin-arm64",
		ghArch: "arm64",
		glabArch: "arm64",
		cloudflaredArch: "arm64",
	},
	x64: {
		os: "darwin",
		arch: "x64",
		claudeCodePkg: "@anthropic-ai/claude-code-darwin-x64",
		claudeCodeNpmSuffix: "darwin-x64",
		codexPkg: "@openai/codex-darwin-x64",
		codexTriple: "x86_64-apple-darwin",
		codexNpmSuffix: "darwin-x64",
		opencodePkg: "opencode-darwin-x64",
		opencodeNpmSuffix: "darwin-x64",
		ghArch: "amd64",
		glabArch: "amd64",
		cloudflaredArch: "amd64",
	},
};

/** Windows x64 target. Only x64 is supported (no ARM64 Windows). Pulls the
 *  platform sub-packages bun already installed into node_modules. */
const WINDOWS_X64_TARGET: TargetInfo = {
	os: "windows",
	arch: "x64",
	claudeCodePkg: "@anthropic-ai/claude-code-win32-x64",
	claudeCodeNpmSuffix: "win32-x64",
	// On Windows the codex binary lives in the platform sub-package, not the
	// umbrella @openai/codex package (whose vendor dir is empty).
	codexPkg: "@openai/codex-win32-x64",
	codexTriple: "x86_64-pc-windows-msvc",
	codexNpmSuffix: "win32-x64",
	opencodePkg: "opencode-windows-x64",
	opencodeNpmSuffix: "windows-x64",
	ghArch: "amd64",
	glabArch: "amd64",
	cloudflaredArch: "amd64",
};

export function targetInfoForArch(arch: DarwinArch): TargetInfo {
	return TARGETS[arch];
}

/** Linux x64 target. Only x64 for now: the npm platform sub-packages use
 *  `linux-x64` and the release assets use `amd64`. */
const LINUX_X64_TARGET: TargetInfo = {
	os: "linux",
	arch: "x64",
	claudeCodePkg: "@anthropic-ai/claude-code-linux-x64",
	claudeCodeNpmSuffix: "linux-x64",
	codexPkg: "@openai/codex-linux-x64",
	// The npm package ships a musl-linked tree even on glibc distros: its
	// `vendor/` dir is `x86_64-unknown-linux-musl`.
	codexTriple: "x86_64-unknown-linux-musl",
	codexNpmSuffix: "linux-x64",
	opencodePkg: "opencode-linux-x64",
	opencodeNpmSuffix: "linux-x64",
	ghArch: "amd64",
	glabArch: "amd64",
	cloudflaredArch: "amd64",
};

export function resolveVendorTarget(options?: {
	hostPlatform?: NodeJS.Platform;
	hostArch?: string;
	env?: Record<string, string | undefined>;
}): TargetInfo {
	const hostPlatform = options?.hostPlatform ?? process.platform;

	// Windows: stage the x64 sub-packages bun installed into node_modules. No
	// cross-arch matrix (TAURI_TARGET_TRIPLE is a macOS-CI concern), so the host
	// arch is the target.
	if (hostPlatform === "win32") {
		const hostArch = options?.hostArch ?? process.arch;
		if (hostArch !== "x64") {
			throw new Error(
				`[stage-vendor] unsupported Windows host arch: ${hostArch} (only x64)`,
			);
		}
		return WINDOWS_X64_TARGET;
	}

	// Linux: the npm platform sub-packages and the release assets exist for
	// x64, so stage those and let Tauri bundle AppImage + deb + rpm.
	if (hostPlatform === "linux") {
		const hostArch = options?.hostArch ?? process.arch;
		if (hostArch !== "x64") {
			throw new Error(
				`[stage-vendor] unsupported Linux host arch: ${hostArch} (only x64)`,
			);
		}
		return LINUX_X64_TARGET;
	}

	if (hostPlatform !== "darwin") {
		throw new Error(
			`[stage-vendor] Helmor only builds on macOS, Windows and Linux; host platform is ${hostPlatform}`,
		);
	}

	const triple = targetTripleFromEnv(options?.env ?? process.env);
	if (triple) {
		if (triple === "aarch64-apple-darwin") return targetInfoForArch("arm64");
		if (triple === "x86_64-apple-darwin") return targetInfoForArch("x64");
		throw new Error(
			`[stage-vendor] unsupported TAURI_TARGET_TRIPLE for macOS: ${triple}`,
		);
	}

	const hostArch = options?.hostArch ?? process.arch;
	if (hostArch === "arm64") return targetInfoForArch("arm64");
	if (hostArch === "x64") return targetInfoForArch("x64");
	throw new Error(`[stage-vendor] unsupported macOS host arch: ${hostArch}`);
}

export function ghArchivePlan(target: TargetInfo): ArchivePlan {
	const arch = target.ghArch;
	// gh ships macOS as `gh_<ver>_macOS_<arch>.zip` and Windows as
	// `gh_<ver>_windows_<arch>.zip`; both nest `bin/gh[.exe]`. Windows has no
	// pinned sha256 (soft-verify), so leave it empty.
	if (target.os === "windows") {
		const slug = `gh_${GH_VERSION}_windows_${arch}`;
		return {
			slug,
			archiveName: `${slug}.zip`,
			url: `https://github.com/cli/cli/releases/download/v${GH_VERSION}/${slug}.zip`,
			sha256: "",
		};
	}
	// Linux ships a `.tar.gz` and publishes `gh_<ver>_checksums.txt`.
	if (target.os === "linux") {
		const slug = `gh_${GH_VERSION}_linux_${arch}`;
		return {
			slug,
			archiveName: `${slug}.tar.gz`,
			url: `https://github.com/cli/cli/releases/download/v${GH_VERSION}/${slug}.tar.gz`,
			sha256: arch === "amd64" ? GH_LINUX_SHA256.amd64 : "",
		};
	}
	const slug = `gh_${GH_VERSION}_macOS_${arch}`;
	return {
		slug,
		archiveName: `${slug}.zip`,
		url: `https://github.com/cli/cli/releases/download/v${GH_VERSION}/${slug}.zip`,
		sha256: GH_SHA256[arch],
	};
}

export function glabArchivePlan(target: TargetInfo): ArchivePlan {
	const arch = target.glabArch;
	// macOS: `glab_<ver>_darwin_<arch>.tar.gz`; Windows: `..._windows_<arch>.zip`.
	if (target.os === "windows") {
		const slug = `glab_${GLAB_VERSION}_windows_${arch}`;
		return {
			slug,
			archiveName: `${slug}.zip`,
			url: `https://gitlab.com/gitlab-org/cli/-/releases/v${GLAB_VERSION}/downloads/${slug}.zip`,
			sha256: "",
		};
	}
	// Linux ships a `.tar.gz`; its hash comes from the release's checksums.txt.
	if (target.os === "linux") {
		const slug = `glab_${GLAB_VERSION}_linux_${arch}`;
		return {
			slug,
			archiveName: `${slug}.tar.gz`,
			url: `https://gitlab.com/gitlab-org/cli/-/releases/v${GLAB_VERSION}/downloads/${slug}.tar.gz`,
			sha256: arch === "amd64" ? GLAB_LINUX_SHA256.amd64 : "",
		};
	}
	const slug = `glab_${GLAB_VERSION}_darwin_${arch}`;
	return {
		slug,
		archiveName: `${slug}.tar.gz`,
		url: `https://gitlab.com/gitlab-org/cli/-/releases/v${GLAB_VERSION}/downloads/${slug}.tar.gz`,
		sha256: GLAB_SHA256[arch],
	};
}

export function cloudflaredArchivePlan(target: TargetInfo): ArchivePlan {
	const arch = target.cloudflaredArch;
	// Windows: upstream publishes a bare `cloudflared-windows-<arch>.exe` (no
	// archive). The slug is the bare `.exe` filename; the staging executor
	// downloads it straight to the destination (no extraction).
	if (target.os === "windows") {
		const slug = `cloudflared-windows-${arch}`;
		return {
			slug,
			archiveName: `cloudflared-${CLOUDFLARED_VERSION}-windows-${arch}.exe`,
			url: `https://github.com/cloudflare/cloudflared/releases/download/${CLOUDFLARED_VERSION}/${slug}.exe`,
			sha256: "",
		};
	}
	// Linux publishes a bare binary (no archive), like Windows; there is no
	// per-asset `.sha256` to pin, so verify softly.
	if (target.os === "linux") {
		const slug = `cloudflared-linux-${arch}`;
		return {
			slug,
			archiveName: slug,
			url: `https://github.com/cloudflare/cloudflared/releases/download/${CLOUDFLARED_VERSION}/${slug}`,
			sha256: "",
		};
	}
	const slug = `cloudflared-darwin-${arch}`;
	return {
		slug,
		archiveName: `cloudflared-${CLOUDFLARED_VERSION}-darwin-${arch}.tgz`,
		url: `https://github.com/cloudflare/cloudflared/releases/download/${CLOUDFLARED_VERSION}/${slug}.tgz`,
		sha256: CLOUDFLARED_SHA256[arch],
	};
}

export function claudeCodeArchivePlan(
	target: TargetInfo,
	version: string,
): ArchivePlan {
	const shaTable =
		target.os === "linux"
			? CLAUDE_CODE_LINUX_SHA256[version]
			: CLAUDE_CODE_SHA256[version];
	if (!shaTable) {
		throw new Error(
			`[stage-vendor] no pinned SHA256 for claude-code ${version} on ${target.os} — add it to the matching SHA table in vendor-platform.ts`,
		);
	}
	const slug = `claude-code-${target.claudeCodeNpmSuffix}-${version}`;
	return {
		slug,
		archiveName: `${slug}.tgz`,
		url: `https://registry.npmjs.org/${target.claudeCodePkg}/-/claude-code-${target.claudeCodeNpmSuffix}-${version}.tgz`,
		sha256:
			target.os === "linux"
				? (shaTable as { x64: string }).x64
				: shaTable[target.arch],
	};
}

export function codexArchivePlan(
	target: TargetInfo,
	version: string,
): ArchivePlan {
	const shaTable =
		target.os === "linux" ? CODEX_LINUX_SHA256[version] : CODEX_SHA256[version];
	if (!shaTable) {
		throw new Error(
			`[stage-vendor] no pinned SHA256 for codex ${version} on ${target.os} — add it to the matching SHA table in vendor-platform.ts`,
		);
	}
	const slug = `codex-${version}-${target.codexNpmSuffix}`;
	return {
		slug,
		archiveName: `${slug}.tgz`,
		url: `https://registry.npmjs.org/@openai/codex/-/${slug}.tgz`,
		sha256:
			target.os === "linux"
				? (shaTable as { x64: string }).x64
				: shaTable[target.arch],
	};
}

export function opencodeArchivePlan(
	target: TargetInfo,
	version: string,
): ArchivePlan {
	const shaTable =
		target.os === "linux"
			? OPENCODE_LINUX_SHA256[version]
			: OPENCODE_SHA256[version];
	if (!shaTable) {
		throw new Error(
			`[stage-vendor] no pinned SHA256 for opencode ${version} on ${target.os} — add it to the matching SHA table in vendor-platform.ts`,
		);
	}
	const slug = `${target.opencodePkg}-${version}`;
	return {
		slug,
		archiveName: `${slug}.tgz`,
		url: `https://registry.npmjs.org/${target.opencodePkg}/-/opencode-${target.opencodeNpmSuffix}-${version}.tgz`,
		sha256:
			target.os === "linux"
				? (shaTable as { x64: string }).x64
				: shaTable[target.arch],
	};
}

/** Platform slug in Kimi's release asset names: `darwin-arm64`, `win32-x64`, … */
export function kimiPlatformSlug(target: TargetInfo): string {
	const os =
		target.os === "windows"
			? "win32"
			: target.os === "linux"
				? "linux"
				: "darwin";
	return `${os}-${target.arch}`;
}

export function kimiArchivePlan(
	target: TargetInfo,
	version: string,
): ArchivePlan {
	const shaTable = KIMI_SHA256[version];
	if (!shaTable) {
		throw new Error(
			`[stage-vendor] no pinned SHA256 for kimi ${version} — add it to KIMI_SHA256 in vendor-platform.ts`,
		);
	}
	const platform = kimiPlatformSlug(target);
	const sha256 = shaTable[platform];
	if (!sha256) {
		throw new Error(
			`[stage-vendor] no pinned SHA256 for kimi ${version} ${platform}`,
		);
	}
	// GitHub release tag is the scoped npm tag `@moonshot-ai/kimi-code@<ver>`,
	// url-encoded in the download path (`@`→`%40`).
	const tag = `%40moonshot-ai/kimi-code%40${version}`;
	const slug = `kimi-code-${platform}-${version}`;
	return {
		slug,
		archiveName: `${slug}.zip`,
		url: `https://github.com/MoonshotAI/kimi-code/releases/download/${tag}/kimi-code-${platform}.zip`,
		sha256,
	};
}

export function llamaArchivePlan(target: TargetInfo): ArchivePlan {
	// Windows: upstream ships `llama-<ver>-bin-win-cpu-x64.zip` (server + CLIs +
	// their `.dll`s). No pinned sha256 (soft-verify), so leave it empty.
	if (target.os === "windows") {
		const slug = `llama-${LLAMA_VERSION}-bin-win-cpu-x64`;
		return {
			slug,
			archiveName: `${slug}.zip`,
			url: `https://github.com/ggml-org/llama.cpp/releases/download/${LLAMA_VERSION}/${slug}.zip`,
			sha256: "",
		};
	}
	const archSlug = target.arch === "arm64" ? "macos-arm64" : "macos-x64";
	const slug = `llama-${LLAMA_VERSION}-bin-${archSlug}`;
	return {
		slug,
		archiveName: `${slug}.tar.gz`,
		url: `https://github.com/ggml-org/llama.cpp/releases/download/${LLAMA_VERSION}/${slug}.tar.gz`,
		sha256: LLAMA_SHA256[target.arch],
	};
}
