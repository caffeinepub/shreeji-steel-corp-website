import Text "mo:core/Text";
import Array "mo:core/Array";
import List "mo:core/List";
import Iter "mo:core/Iter";

actor {
  let submissions = List.empty<Submission>();

  type Submission = {
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
    timestamp : Int;
  };

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, phone : Text, message : Text, timestamp : Int) : async () {
    let submission : Submission = {
      name;
      email;
      phone;
      message;
      timestamp;
    };
    submissions.add(submission);
  };

  public query ({ caller }) func getSubmissions() : async [Submission] {
    submissions.values().toArray();
  };
};
