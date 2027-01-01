import { searchSettings } from "../config/searchSettings";

/**
 * Makes a GET request to the specified URL and returns the data
 * @returns {Promise} - A promise that resolves with the data or rejects with an error
 */
export function fetchData(): Promise<Data> {
  const url = `${searchSettings.blogUrl}/feeds/posts/default/?alt=json-in-script&max-results=500`;
  return new Promise((resolve, reject) => {
    $.ajax({
      url: url,
      type: "get",
      dataType: "jsonp",
      success: resolve,
      error: (_xhr, _status, error) => reject(error),
    });
  });
}
