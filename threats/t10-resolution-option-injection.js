(function () {
  var threat = // begin JSON
  {
    id: "T10",
    name: "Resolution Option Injection",
    desc: "A DID URL author may intentionally construct a DID URL with query parameters intended to mislead the DID URL user when dereferenced by the DID-enabled application. For example, a DID URL may include versionTime or versionId query parameters when responding to a DID Authentication challenge to reference an earlier version of the DID document when the DID-enabled application intended to verify against the current state.",
    response: [
      {
        id: "R15",
        name: "Elevate only safe and appropriate query parameters",
        desc: "The DID-enabled Application elevates a DID URL query parameter to a resolution option only if it understands what that parameter means and it is safe and appropriate in its current context. It rejects or removes any other parameter before resolution."
      }
    ],
    elements: ["E3", "D4", "F4", "F5", "T3", "P3", "F6", "P4", "D8", "D9"],
    taxonomyName: "STRIDE",
    taxonomyClass: "Spoofing",
    tags: ["security"]
  };

  window.ThreatModel.register(threat);
})();
