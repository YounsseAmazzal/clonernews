import { fetchIds, fetchItem } from "./api.js";
import { createPostElement } from "./ui.js";

let allIds = [];
let currentIndex = 0;
let currentType = "newstories";
let isLoading = false;
let liveUpdateInterval = null;
const BATCH_SIZE = 10;

const feed = document.getElementById("news-feed");
const loader = document.getElementById("loading-indicator");
const newContentToast = document.getElementById("new-content-toast");

async function init(type = "newstories") {
  if (liveUpdateInterval) {
    clearInterval(liveUpdateInterval);
    liveUpdateInterval = null;
  }

  currentType = type;
  currentIndex = 0;
  allIds = [];

  feed.innerHTML = "";
  newContentToast.classList.add("hidden");

  loader.style.display = "block";

  try {
    allIds = await fetchIds(currentType);
    await loadBatch();

    setupInfiniteScroll();
    startLiveUpdates();
  } catch (error) {
    console.error("Error initializing:", error);
  }
}

async function loadBatch() {
  if (isLoading || currentIndex >= allIds.length) return;

  isLoading = true;
  loader.style.display = "block";

  const batchIds = allIds.slice(currentIndex, currentIndex + BATCH_SIZE);

  const promises = batchIds.map((id) => fetchItem(id));
  console.log(batchIds);
  const items = await Promise.all(promises);

  items.forEach((item) => {
    if (item) {
    if (currentType === 'newstories' && item.type === 'poll') {
        return; 
    }
      const el = createPostElement(item);
      feed.appendChild(el);
    }
  });

  currentIndex += BATCH_SIZE;
  isLoading = false;

  if (currentIndex >= allIds.length) loader.style.display = "none";
}

function setupInfiniteScroll() {
    const checkScrollPosition = () => {
        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 500) {
            loadBatch();
        }
    }
    window.addEventListener('scroll', throttle(checkScrollPosition, 100));
}

function throttle(func, limit) {
    let inThrottle
    return function() {
        if (!inThrottle) {
            func()
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

function startLiveUpdates() {
  liveUpdateInterval = setInterval(async () => {
    const latestIds = await fetchIds(currentType);

    if (
      latestIds.length > 0 && allIds.length > 0 && latestIds[0] !== allIds[0]
    ) {
      newContentToast.classList.remove("hidden");

      let typeLabel = currentType === "jobstories" ? "Jobs" : "Stories";
      newContentToast.textContent = `🔔 New ${typeLabel} available. Tap to refresh.`;

      newContentToast.onclick = () => {
        init(currentType);
      };
    }
  }, 5000);
}

window.switchFeed = (type) => init(type);

init("newstories");
