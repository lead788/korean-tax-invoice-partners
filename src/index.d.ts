export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestTaxInvoiceClientsInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자등록번호 10자리 */
	businessNo: string;
	/** 거래처 이름 일부로 걸러 볼 때 쓴다(40자 이내) */
	keyword?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
}
/** 전자세금계산서 거래처 목록 조회 요청 */
export function requestTaxInvoiceClients(input: RequestTaxInvoiceClientsInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetTaxInvoiceClientsInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 전자세금계산서 거래처 목록 조회 결과 조회 */
export function getTaxInvoiceClients(input: GetTaxInvoiceClientsInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestTaxInvoiceItemsInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자등록번호 10자리 */
	businessNo: string;
	/** 품목 이름 일부로 걸러 볼 때 쓴다(40자 이내) */
	keyword?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
}
/** 전자세금계산서 내품목 목록 조회 요청 */
export function requestTaxInvoiceItems(input: RequestTaxInvoiceItemsInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetTaxInvoiceItemsInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 전자세금계산서 내품목 목록 조회 결과 조회 */
export function getTaxInvoiceItems(input: GetTaxInvoiceItemsInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForTaxInvoiceClients(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForTaxInvoiceItems(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	requestTaxInvoiceClients(input: RequestTaxInvoiceClientsInput, options?: ApickOptions): Promise<ApickResponse>;
	getTaxInvoiceClients(input: GetTaxInvoiceClientsInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestTaxInvoiceItems(input: RequestTaxInvoiceItemsInput, options?: ApickOptions): Promise<ApickResponse>;
	getTaxInvoiceItems(input: GetTaxInvoiceItemsInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForTaxInvoiceClients(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForTaxInvoiceItems(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestTaxInvoiceClients;
export default main;
