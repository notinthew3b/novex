
/* =========================================
   NOVEX — LIVE MARKET DATA
   CoinGecko API Integration
========================================= */

/* =========================================
   CONFIGURATION
========================================= */

const MARKET_API =
    "https://api.coingecko.com/api/v3/coins/markets";

const COINS = [
    "bitcoin",
    "ethereum",
    "solana",
    "binancecoin",
    "ripple"
];

const REFRESH_INTERVAL = 60 * 1000;

const marketPriceFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
});

const marketCapFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 2
});

/* =========================================
   FETCH MARKET DATA
========================================= */

async function fetchMarketData() {
    try {
        const params = new URLSearchParams({
            vs_currency: "usd",
            ids: COINS.join(","),
            price_change_percentage: "24h"
        });

        const response = await fetch(`${MARKET_API}?${params}`);

        if (!response.ok) {
            throw new Error(`Market API error: ${response.status}`);
        }

        const marketData = await response.json();

        if (!Array.isArray(marketData)) {
            throw new Error("Invalid market data received.");
        }

        marketData.forEach((coin) => {
            updateTickerPrice(coin);
            updateMarketRow(coin);
        });

        console.info("NOVEX: Market data updated successfully.");

    } catch (error) {
        console.error("NOVEX market data error:", error);

        showMarketError();
    }
}

/* =========================================
   UPDATE MARKET TICKER
========================================= */

function updateTickerPrice(coin) {
    const priceElement = document.querySelector(
        `[data-coin="${coin.id}"]`
    );

    const changeElement = document.querySelector(
        `[data-change="${coin.id}"]`
    );

    if (priceElement) {
        priceElement.textContent =
            marketPriceFormatter.format(coin.current_price);
    }

    if (changeElement) {
        updatePercentage(changeElement, coin.price_change_percentage_24h);
    }
}

/* =========================================
   UPDATE MARKETS TABLE
========================================= */

function updateMarketRow(coin) {
    const priceElement = document.querySelector(
        `[data-market-price="${coin.id}"]`
    );

    const changeElement = document.querySelector(
        `[data-market-change="${coin.id}"]`
    );

    const capElement = document.querySelector(
        `[data-market-cap="${coin.id}"]`
    );

    if (priceElement) {
        priceElement.textContent =
            marketPriceFormatter.format(coin.current_price);
    }

    if (changeElement) {
        updatePercentage(changeElement, coin.price_change_percentage_24h);
    }

    if (capElement) {
        capElement.textContent = coin.market_cap
            ? marketCapFormatter.format(coin.market_cap)
            : "--";
    }
}

/* =========================================
   FORMAT PRICE CHANGE
========================================= */

function updatePercentage(element, value) {
    if (value === null || value === undefined) {
        element.textContent = "--";
        element.classList.remove("negative");
        return;
    }

    const isPositive = value >= 0;

    element.textContent =
        `${isPositive ? "+" : ""}${value.toFixed(2)}%`;

    element.classList.toggle("negative", !isPositive);
}

/* =========================================
   HANDLE API ERRORS
========================================= */

function showMarketError() {
    document.querySelectorAll(
        ".ticker-price, .market-row-price"
    ).forEach((element) => {
        element.textContent = "Unavailable";
    });

    document.querySelectorAll(
        ".ticker-change, .market-row-change"
    ).forEach((element) => {
        element.textContent = "--";
    });

    document.querySelectorAll(".market-row-cap").forEach((element) => {
        element.textContent = "--";
    });
}

/* =========================================
   INITIALIZE MARKET DATA
========================================= */

function initializeMarketData() {
    // Fetch immediately when the page loads.
    fetchMarketData();

    // Refresh market information every 60 seconds.
    setInterval(fetchMarketData, REFRESH_INTERVAL);
}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initializeMarketData,
        { once: true }
    );
} else {
    initializeMarketData();
}
