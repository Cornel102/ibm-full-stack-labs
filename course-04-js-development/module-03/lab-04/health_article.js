// 1. Create an XMLHttpRequest object and point to health.json
var xhr = new XMLHttpRequest();
var url = './health_article.json';


// 2. Configure an asynchronous GET request and expect a JSON response
xhr.open('GET', url, true);
xhr.responseType = 'json';

// 3. Run this callback when the request finishes loading
xhr.onload = function () {
  // Confirm the HTTP request succeeded and response data exists
  if (xhr.status >= 200 && xhr.status < 300 && xhr.response) {
    var articles = xhr.response.articles;
    var articlesDiv = document.getElementById('articles');

    // Clear existing content before rendering articles
    articlesDiv.innerHTML = '';

    // Build and append DOM elements for each article
    articles.forEach(function (article) {
      var articleDiv = document.createElement('div');
      articleDiv.classList.add('article');

      // Article title
      var title = document.createElement('h2');
      title.textContent = article.title;

      // Article description
      var description = document.createElement('p');
      description.textContent = article.description;

      // Ways to achieve section (matches "ways_to_achieve" in JSON)
      var waysHeader = document.createElement('h3');
      waysHeader.textContent = 'Ways to Achieve:';

      var waysList = document.createElement('ul');
      article.ways_to_achieve.forEach(function (way) {
        var listItem = document.createElement('li');
        listItem.textContent = way;
        waysList.appendChild(listItem);
      });

      // Benefits section (matches "benefits" in JSON)
      var benefitsHeader = document.createElement('h3');
      benefitsHeader.textContent = 'Benefits:';

      var benefitsList = document.createElement('ul');
      article.benefits.forEach(function (benefit) {
        var listItem = document.createElement('li');
        listItem.textContent = benefit;
        benefitsList.appendChild(listItem);
      });

      // Append all elements to this article's container
      articleDiv.appendChild(title);
      articleDiv.appendChild(description);
      articleDiv.appendChild(waysHeader);
      articleDiv.appendChild(waysList);
      articleDiv.appendChild(benefitsHeader);
      articleDiv.appendChild(benefitsList);

      // Add the completed article block to the page
      articlesDiv.appendChild(articleDiv);
    });
  } else {
    console.error('Failed to load health articles. Status:', xhr.status);
  }
};

// 4. Handle network-level errors (for example, missing file or connection drop)
xhr.onerror = function () {
  console.error('Network error while fetching health.json');
};

// 5. Send the request
xhr.send();