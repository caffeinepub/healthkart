import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SheetsIntegrationDiagnostics {
    lastSheetsSubmissionResponse?: string;
    lastSheetsSubmissionRequest?: string;
}
export interface Article {
    id: bigint;
    title: string;
    content: string;
    author: string;
    publicationDate: Time;
    category: string;
}
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export type Time = bigint;
export interface ContactSubmission {
    id: bigint;
    name: string;
    email: string;
    zipCode: string;
    topicOfInterest: string;
    submissionTime: Time;
    phone: string;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export type Blob = Uint8Array;
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface ChunkRequest {
    currentChunk: bigint;
    projectId: string;
    chunkSize: bigint;
}
export interface ChunkResponse {
    isLastChunk: boolean;
    chunkBlob: Blob;
}
export interface StaticInfo {
    missionStatement: string;
    privacyPolicy: string;
    telegramLink: string;
    whatsappNumber: string;
    disclaimer: string;
    headerContact: string;
    footerContact: string;
    contactPhone: string;
}
export interface ExportInfo {
    deploymentInstructions: string;
    configurationFiles: Array<string>;
    supportedPlatforms: Array<string>;
}
export interface backendInterface {
    addArticle(title: string, content: string, author: string, category: string): Promise<bigint>;
    addProjectZip(projectId: string, zipBlob: Blob): Promise<void>;
    getAllArticles(): Promise<Array<Article>>;
    getAllContactSubmissions(): Promise<Array<ContactSubmission>>;
    getArticleById(id: bigint): Promise<Article>;
    getExportInfo(): Promise<ExportInfo>;
    getFullExportZip(projectId: string): Promise<Blob>;
    getSheetsIntegrationDiagnostics(): Promise<SheetsIntegrationDiagnostics>;
    getStaticInfo(): Promise<StaticInfo>;
    requestNextChunkBlobs(request: ChunkRequest): Promise<ChunkResponse>;
    showContactForms(): Promise<Array<ContactSubmission>>;
    submitContact(name: string, email: string, phone: string, zipCode: string, topicOfInterest: string): Promise<bigint>;
    submitToGoogleSheets(name: string, email: string, phone: string, zipCode: string, topicOfInterest: string | null): Promise<void>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
}
