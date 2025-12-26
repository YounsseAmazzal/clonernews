const BASE_URL = "https://hacker-news.firebaseio.com/v0";

export async function fetchIds(type) {
  try {
    // Types: 'newstories', 'jobstories'
    if (type === "toppolls") {
      const response = await fetch("http://hn.algolia.com/api/v1/search_by_date?tags=poll");
      if (!response.ok) throw new Error("Network error");
      
      const data = await response.json();
      return data.hits.map(item => item.objectID); 
    }
    
    const response = await fetch(`${BASE_URL}/${type}.json`);
    if (!response.ok) throw new Error("Network error");
    return await response.json(); 

  } catch (error) {
    console.error("Failed to fetch IDs:", error);
    return [];
  }
}

export async function fetchItem(id) {
  try {
    const response = await fetch(`${BASE_URL}/item/${id}.json`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching item ${id}:`, error);
    return null;
  }
}
