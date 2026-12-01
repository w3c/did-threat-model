(function () {
  var threat = // begin JSON
  {
    id: "T9",
    name: "DOS from Dereferencing Cycles",
    desc: "DID URLs may be constructed in such a way that when dereferenced by DID-enabled applications they cause a dereferencing cycle. These can occur when a DID document references another DID (or URL) that eventually leads back to a previously dereferenced identifier, forming a loop. This is a Denial of Service vulnerability.",
    response: [
      {
        id: "R13",
        name: "Recursion Depth",
        desc: "The DID-enabled application defines a maximum depth it will dereference from any starting identifier. When it reaches this limit, it stops dereferencing and reports an error."
      },
      {
        id: "R14",
        name: "Cycle Detection",
        desc: "During dereferencing, the DID-enabled application keeps a track of identifiers it has already dereferenced. When it encounters an identifier in this set, it stops dereferencing further and returns an error."
      }
    ],
    elements: ["P3", "P4", "D4", "D8", "F5", "F6", "F7"],
    taxonomyName: "STRIDE",
    taxonomyClass: "Denial",
    tags: ["security"]
  };

  window.ThreatModel.register(threat);
})();
