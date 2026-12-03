function addRecommendation() {
  // Get the message of the new recommendation
  let recommendation = document.getElementById("new_recommendation");

  // If the user has left a recommendation, add it and display the pop-up
  if (recommendation.value != null && recommendation.value.trim() !== "") {
    console.log("New recommendation added");

    // Create a new 'recommendation' element and set its content safely
    const element = document.createElement("div");
    element.setAttribute("class", "recommendation");

    const openQuote = document.createElement("span");
    openQuote.innerHTML = "&#8220;";

    const textNode = document.createTextNode(" " + recommendation.value.trim() + " ");

    const closeQuote = document.createElement("span");
    closeQuote.innerHTML = "&#8221;";

    element.appendChild(openQuote);
    element.appendChild(textNode);
    element.appendChild(closeQuote);

    // Add this element to the end of the list of recommendations
    document.getElementById("all_recommendations").appendChild(element);

    // Reset the value of the textarea
    recommendation.value = "";

    // Show confirmation pop-up
    showPopup(true);
  }
}

function showPopup(bool) {
  const popup = document.getElementById("popup");
  popup.style.visibility = bool ? "visible" : "hidden";
}