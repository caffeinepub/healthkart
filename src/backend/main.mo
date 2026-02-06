import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Blob "mo:core/Blob";
import Runtime "mo:core/Runtime";
import OutCall "http-outcalls/outcall";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import MixinStorage "blob-storage/Mixin";

actor {
  include MixinStorage();

  type ContactSubmission = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    zipCode : Text;
    topicOfInterest : Text;
    submissionTime : Time.Time;
  };

  module ContactSubmission {
    public func compare(submission1 : ContactSubmission, submission2 : ContactSubmission) : Order.Order {
      Nat.compare(submission1.id, submission2.id);
    };
  };

  type Article = {
    id : Nat;
    title : Text;
    content : Text;
    author : Text;
    category : Text;
    publicationDate : Time.Time;
  };

  module Article {
    public func compare(article1 : Article, article2 : Article) : Order.Order {
      Nat.compare(article1.id, article2.id);
    };
  };

  type StaticInfo = {
    contactPhone : Text;
    whatsappNumber : Text;
    telegramLink : Text;
    headerContact : Text;
    footerContact : Text;
    missionStatement : Text;
    disclaimer : Text;
    privacyPolicy : Text;
  };

  type ExportInfo = {
    deploymentInstructions : Text;
    supportedPlatforms : [Text];
    configurationFiles : [Text];
  };

  var lastSheetsSubmissionResponse : ?Text = null;
  var lastSheetsSubmissionRequest : ?Text = null;

  type SheetsIntegrationDiagnostics = {
    lastSheetsSubmissionResponse : ?Text;
    lastSheetsSubmissionRequest : ?Text;
  };

  public query ({ caller }) func getSheetsIntegrationDiagnostics() : async SheetsIntegrationDiagnostics {
    {
      lastSheetsSubmissionResponse;
      lastSheetsSubmissionRequest;
    };
  };

  let contactSubmissions = Map.empty<Nat, ContactSubmission>();
  let articles = Map.empty<Nat, Article>();

  var projectZips = Map.empty<Text, Blob.Blob>();

  var nextContactId = 1;
  var nextArticleId = 1;

  var googleSheetsUrl = "https://docs.google.com/spreadsheets/d/1-JMhYBl42eKoX7L8RqHtOxo5FJ3sYrS2piWQfgcG18I/gid=681179061#gid=681179061/Contacts";

  public query ({ caller }) func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  public shared ({ caller }) func submitContact(name : Text, email : Text, phone : Text, zipCode : Text, topicOfInterest : Text) : async Nat {
    let submission : ContactSubmission = {
      id = nextContactId;
      name;
      email;
      phone;
      zipCode;
      topicOfInterest;
      submissionTime = Time.now();
    };
    contactSubmissions.add(nextContactId, submission);
    nextContactId += 1;

    await submitToGoogleSheets(name, email, phone, zipCode, ?topicOfInterest);

    submission.id;
  };

  public query ({ caller }) func showContactForms() : async [ContactSubmission] {
    contactSubmissions.values().toArray();
  };

  public shared ({ caller }) func addArticle(title : Text, content : Text, author : Text, category : Text) : async Nat {
    let article : Article = {
      id = nextArticleId;
      title;
      content;
      author;
      category;
      publicationDate = Time.now();
    };
    articles.add(nextArticleId, article);
    nextArticleId += 1;
    article.id;
  };

  public query ({ caller }) func getAllArticles() : async [Article] {
    articles.values().toArray().sort();
  };

  public query ({ caller }) func getAllContactSubmissions() : async [ContactSubmission] {
    contactSubmissions.values().toArray().sort();
  };

  public query ({ caller }) func getArticleById(id : Nat) : async Article {
    switch (articles.get(id)) {
      case (null) { Runtime.trap("Article not found") };
      case (?article) { article };
    };
  };

  public query ({ caller }) func getStaticInfo() : async StaticInfo {
    {
      contactPhone = "+1 (332) 400-6582";
      whatsappNumber = "+13324006582";
      telegramLink = "https://t.me/pharmacyexpress1";
      headerContact = "+1 (332) 400-6582";
      footerContact = "+1 (332) 400-6582";
      missionStatement = "Our mission is to provide educational content on safe medication practices and general health awareness. All content is for educational purposes only and should not be considered medical advice.";
      disclaimer = "Disclaimer: The information provided on this website is for educational purposes only and is not intended as medical advice. Always consult with a qualified healthcare professional for medical advice or treatment.";
      privacyPolicy = "We value your privacy and comply with all relevant data protection regulations. No sensitive or medical data is collected. All information submitted is used solely for educational purposes and lead generation. For more details, please read our full privacy policy.";
    };
  };

  public query ({ caller }) func getExportInfo() : async ExportInfo {
    {
      deploymentInstructions = "To deploy this project, extract the ZIP file, build the frontend using the provided build scripts, and upload the contents to your preferred hosting platform. Ensure all environment variables and configurations are set according to the included documentation. ";
      supportedPlatforms = [
        "Netlify",
        "Vercel",
        "Standard Web Servers",
      ];
      configurationFiles = [
        "netlify.toml",
        "vercel.json",
        "build scripts",
      ];
    };
  };

  public shared ({ caller }) func submitToGoogleSheets(name : Text, email : Text, phone : Text, zipCode : Text, topicOfInterest : ?Text) : async () {
    let topic = switch (topicOfInterest) {
      case (null) { "" };
      case (?value) { value };
    };

    let requestBody = "{ \"name\": \"" # name # "\", \"email\": \"" # email # "\", \"phone\": \"" # phone # "\", \"zipCode\": \"" # zipCode # "\", \"topicOfInterest\": \"" # topic # "\" }";

    lastSheetsSubmissionRequest := ?requestBody;

    let response = await OutCall.httpPostRequest(googleSheetsUrl, [ { name = "Content-Type"; value = "application/json" } ], requestBody, transform);
    lastSheetsSubmissionResponse := ?response;

    if (response == "Error") {
      Runtime.trap("Google Sheet update failed!:\n" # response);
    };
  };

  // Export ZIP functionality (KEEP THIS UNTIL VERCEL DEPLOYMENT AND MAIN ZIP REMAIN ACCESSIBLE)
  public query ({ caller }) func getFullExportZip(projectId : Text) : async Blob.Blob {
    switch (projectZips.get(projectId)) {
      case (?zipBlob) { zipBlob };
      case (null) { Runtime.trap("Project not found: " # projectId) };
    };
  };

  public type ChunkRequest = {
    projectId : Text;
    currentChunk : Nat;
    chunkSize : Nat;
  };

  public type ChunkResponse = {
    chunkBlob : Blob.Blob;
    isLastChunk : Bool;
  };

  // Returns up to chunkSize bytes for the requested chunk number. Returns (empty blob, true) when last chunk is reached.
  public query ({ caller }) func requestNextChunkBlobs(request : ChunkRequest) : async ChunkResponse {
    switch (projectZips.get(request.projectId)) {
      case (null) { Runtime.trap("Project not found: " # request.projectId) };
      case (?zipBlob) {
        let startIdx = request.currentChunk * request.chunkSize;
        if (startIdx >= zipBlob.size()) {
          return { chunkBlob = Blob.fromArray([]); isLastChunk = true };
        };

        let endIdx = Nat.min(startIdx + request.chunkSize, zipBlob.size());
        let chunk = zipBlob.toArray().sliceToArray(startIdx, endIdx);
        let chunkBlob = Blob.fromArray(chunk);

        let isLastChunk = endIdx >= zipBlob.size();

        { chunkBlob; isLastChunk };
      };
    };
  };

  public shared ({ caller }) func addProjectZip(projectId : Text, zipBlob : Blob.Blob) : async () {
    projectZips.add(projectId, zipBlob);
  };
};
