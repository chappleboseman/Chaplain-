
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { GoogleGenAI } from "@google/genai";

// --- DATA INITIALIZATION ---
// This section contains all the data from the provided documents,
// structured for efficient lookup and use by the application.

const SUITS = {
    Hearts: { unicode: '♥', color: 'red' },
    Clubs: { unicode: '♣', color: 'black' },
    Diamonds: { unicode: '♦', color: 'red' },
    Spades: { unicode: '♠', color: 'black' },
};

const SOLAR_VALUE_TO_CARD = {
    1: { id: 'AceHearts', name: 'Ace of Hearts', rank: 'A', suit: 'Hearts' },
    2: { id: 'TwoHearts', name: '2 of Hearts', rank: '2', suit: 'Hearts' },
    3: { id: 'ThreeHearts', name: '3 of Hearts', rank: '3', suit: 'Hearts' },
    4: { id: 'FourHearts', name: '4 of Hearts', rank: '4', suit: 'Hearts' },
    5: { id: 'FiveHearts', name: '5 of Hearts', rank: '5', suit: 'Hearts' },
    6: { id: 'SixHearts', name: '6 of Hearts', rank: '6', suit: 'Hearts' },
    7: { id: 'SevenHearts', name: '7 of Hearts', rank: '7', suit: 'Hearts' },
    8: { id: 'EightHearts', name: '8 of Hearts', rank: '8', suit: 'Hearts' },
    9: { id: 'NineHearts', name: '9 of Hearts', rank: '9', suit: 'Hearts' },
    10: { id: 'TenHearts', name: '10 of Hearts', rank: '10', suit: 'Hearts' },
    11: { id: 'JackHearts', name: 'Jack of Hearts', rank: 'J', suit: 'Hearts' },
    12: { id: 'QueenHearts', name: 'Queen of Hearts', rank: 'Q', suit: 'Hearts' },
    13: { id: 'KingHearts', name: 'King of Hearts', rank: 'K', suit: 'Hearts' },
    14: { id: 'AceClubs', name: 'Ace of Clubs', rank: 'A', suit: 'Clubs' },
    15: { id: 'TwoClubs', name: '2 of Clubs', rank: '2', suit: 'Clubs' },
    16: { id: 'ThreeClubs', name: '3 of Clubs', rank: '3', suit: 'Clubs' },
    17: { id: 'FourClubs', name: '4 of Clubs', rank: '4', suit: 'Clubs' },
    18: { id: 'FiveClubs', name: '5 of Clubs', rank: '5', suit: 'Clubs' },
    19: { id: 'SixClubs', name: '6 of Clubs', rank: '6', suit: 'Clubs' },
    20: { id: 'SevenClubs', name: '7 of Clubs', rank: '7', suit: 'Clubs' },
    21: { id: 'EightClubs', name: '8 of Clubs', rank: '8', suit: 'Clubs' },
    22: { id: 'NineClubs', name: '9 of Clubs', rank: '9', suit: 'Clubs' },
    23: { id: 'TenClubs', name: '10 of Clubs', rank: '10', suit: 'Clubs' },
    24: { id: 'JackClubs', name: 'Jack of Clubs', rank: 'J', suit: 'Clubs' },
    25: { id: 'QueenClubs', name: 'Queen of Clubs', rank: 'Q', suit: 'Clubs' },
    26: { id: 'KingClubs', name: 'King of Clubs', rank: 'K', suit: 'Clubs' },
    27: { id: 'AceDiamonds', name: 'Ace of Diamonds', rank: 'A', suit: 'Diamonds' },
    28: { id: 'TwoDiamonds', name: '2 of Diamonds', rank: '2', suit: 'Diamonds' },
    29: { id: 'ThreeDiamonds', name: '3 of Diamonds', rank: '3', suit: 'Diamonds' },
    30: { id: 'FourDiamonds', name: '4 of Diamonds', rank: '4', suit: 'Diamonds' },
    31: { id: 'FiveDiamonds', name: '5 of Diamonds', rank: '5', suit: 'Diamonds' },
    32: { id: 'SixDiamonds', name: '6 of Diamonds', rank: '6', suit: 'Diamonds' },
    33: { id: 'SevenDiamonds', name: '7 of Diamonds', rank: '7', suit: 'Diamonds' },
    34: { id: 'EightDiamonds', name: '8 of Diamonds', rank: '8', suit: 'Diamonds' },
    35: { id: 'NineDiamonds', name: '9 of Diamonds', rank: '9', suit: 'Diamonds' },
    36: { id: 'TenDiamonds', name: '10 of Diamonds', rank: '10', suit: 'Diamonds' },
    37: { id: 'JackDiamonds', name: 'Jack of Diamonds', rank: 'J', suit: 'Diamonds' },
    38: { id: 'QueenDiamonds', name: 'Queen of Diamonds', rank: 'Q', suit: 'Diamonds' },
    39: { id: 'KingDiamonds', name: 'King of Diamonds', rank: 'K', suit: 'Diamonds' },
    40: { id: 'AceSpades', name: 'Ace of Spades', rank: 'A', suit: 'Spades' },
    41: { id: 'TwoSpades', name: '2 of Spades', rank: '2', suit: 'Spades' },
    42: { id: 'ThreeSpades', name: '3 of Spades', rank: '3', suit: 'Spades' },
    43: { id: 'FourSpades', name: '4 of Spades', rank: '4', suit: 'Spades' },
    44: { id: 'FiveSpades', name: '5 of Spades', rank: '5', suit: 'Spades' },
    45: { id: 'SixSpades', name: '6 of Spades', rank: '6', suit: 'Spades' },
    46: { id: 'SevenSpades', name: '7 of Spades', rank: '7', suit: 'Spades' },
    47: { id: 'EightSpades', name: '8 of Spades', rank: '8', suit: 'Spades' },
    48: { id: 'NineSpades', name: '9 of Spades', rank: '9', suit: 'Spades' },
    49: { id: 'TenSpades', name: '10 of Spades', rank: '10', suit: 'Spades' },
    50: { id: 'JackSpades', name: 'Jack of Spades', rank: 'J', suit: 'Spades' },
    51: { id: 'QueenSpades', name: 'Queen of Spades', rank: 'Q', suit: 'Spades' },
    52: { id: 'KingSpades', name: 'King of Spades', rank: 'K', suit: 'Spades' },
    0: { id: 'Joker', name: 'The Joker', rank: 'Joker', suit: null }
};
const CARD_ID_TO_SOLAR_VALUE = Object.fromEntries(Object.entries(SOLAR_VALUE_TO_CARD).map(([sv, card]) => [card.id, parseInt(sv)]));

const SPIRITUAL_SPREAD = Object.values(SOLAR_VALUE_TO_CARD)
    .filter(c => c.id !== 'Joker')
    .sort((a, b) => CARD_ID_TO_SOLAR_VALUE[a.id] - CARD_ID_TO_SOLAR_VALUE[b.id])
    .map(c => c.id);

const MUNDANE_SPREAD = ['ThreeHearts', 'AceClubs', 'QueenClubs', 'TenSpades', 'FiveClubs', 'ThreeDiamonds', 'AceSpades', 'SevenHearts', 'SevenDiamonds', 'FiveSpades', 'JackHearts', 'NineClubs', 'NineSpades', 'TwoHearts', 'KingHearts', 'KingDiamonds', 'SixHearts', 'FourClubs', 'TwoDiamonds', 'JackSpades', 'EightClubs', 'SixDiamonds', 'FourSpades', 'TenHearts', 'TenDiamonds', 'EightSpades', 'AceHearts', 'AceDiamonds', 'QueenDiamonds', 'FiveHearts', 'ThreeClubs', 'ThreeSpades', 'NineHearts', 'SevenClubs', 'FiveDiamonds', 'QueenSpades', 'JackClubs', 'NineDiamonds', 'SevenSpades', 'TwoClubs', 'KingClubs', 'JackDiamonds', 'FourHearts', 'FourDiamonds', 'TwoSpades', 'EightHearts', 'SixClubs', 'SixSpades', 'QueenHearts', 'TenClubs', 'EightDiamonds', 'KingSpades'];

const POSITION_MEANINGS = {
    BirthCard: { title: "Birth Card (Clay Card)", mantra: "I am born", description: "Your Birth Card is the specific clay that you were crafted from, it reveals the primary purpose of your life, it is the body of which your soul animates. It is your vessel that bears your essence." },
    SunCard: { title: "Sun Card", mantra: "I am", description: "Your sun card is your identity, your ego, it's how you become the best of what clay your made of or cloth you're cut from. It how to use the gift you are here to give, and the fuel to ignite the light that you are here to shine." },
    MoonCard: { title: "Moon Card", mantra: "I feel", description: "Your Moon Card reveals the energy pattern that supports you and nurtures you on your life's journey. It's your inner monologue and mental security, your subconscious. Inner world and innate emotional responses." },
    MarsCard: { title: "Mars Card", mantra: "I act", description: "Your Mars Card reveals how you go after your goals in life and how you structure your life; in romantic relationships, this pattern is what you desire of the masculine and/or how you express your masculine side. It's how you take action and assert yourself and handle your aggressive prowess." },
    MercuryCard: { title: "Mercury Card", mantra: "I think", description: "Your Mercury Card symbolizes the way you think, how you communicate, text, message, write, talk, translate, transmute and the mental formation from your childhood experiences." },
    JupiterCard: { title: "Jupiter Card", mantra: "I grow", description: "Your Jupiter Card reveals how you can expand your horizons and bring more abundance into your life: this includes financial abundance. The process of expansion and evolution. A lucky teacher the guru Jupiter is! Jupiter is the Good Cop." },
    VenusCard: { title: "Venus Card", mantra: "I love", description: "Your Venus Card reveals what you desire and your interest, which is your inner compass in life; in romantic relationships, this pattern is what you desire of the feminine and/or how you express your feminine side. Your trophy" },
    SaturnCard: { title: "Saturn Card", mantra: "I achieve", description: "Your Saturn Card indicates the life lesson you must learn in order to find health and well-being in your life. It shows you where the line is drawn, the threshold. It warns when not to ride on your high horse. If Jupiter is the freedom of driving, Saturn is the road signs, street lines, lights and stop signs. Saturn is the bad cop" },
    RahuCard: { title: "Rahu Card (North Node)", mantra: "I desire", description: "Your Rahu Card embodies energies of desire, ambition, and a strong drive to achieve material goals. It carries an eclipsing quality, signifying hidden desires that need examination and can obscure certain life aspects. Additionally, Rahu card indicates the influence of karmic forces, both from past lives and the current one, suggesting a need to address and resolve karmic debts when it appears in a reading." },
    KetuCard: { title: "Ketu Card (South Node)", mantra: "I release", description: "Your Ketu Card embodies energies of detachment, spirituality, and the pursuit of spiritual growth, contrasting with the desires of Rahu. It signifies a focus on inner exploration and the resolution of past-life karma, suggesting that certain life events and challenges are linked to previous incarnations. Ketu's energy also brings a sense of mysticism and heightened intuition, making it a favorable period for spiritual pursuits and self-reflection when it appears in a reading." },
    EclipticCard: { title: "Ecliptic (Earth Card)", mantra: "I transform and enhance my perspective", description: "Your Ecliptic Earth Card signifies a pivotal moment marked by significant life events and transformative changes. It focuses on material and practical concerns, temporarily obscuring the path to stability, much like an eclipse. This card prompts introspection, adaptation, and the need to balance both material and spiritual aspects during times of transformation." },
    UranusCard: { title: "Uranus Card", mantra: "I innovate and evolve", description: "Your Uranus Card shows you how you ground your energy in life. It also reveals the ways in which you may be unexpectedly grounded by life." },
    NeptuneCard: { title: "Neptune Card", mantra: "I dream and believe", description: "Your Neptune Card is a superpower you possess. But it's probably cloaked in illusion or delusion, and thus you may not know how to utilize it as a superpower in your life." },
    PlutoCard: { title: "Pluto Card", mantra: "I empower", description: "Your Pluto Card represents your deepest, darkest, most irrational fear. It's a shadow cast over your life. And yet, it's the ladder of transcendence upon which you elevate your life." },
    YinCard: { title: "Yin (Negative Karma) Card", mantra: "I give", description: "Yin Card represents a karmic debt you owe from a past life. People whose Birth Card is your Yin Card have come into your life for you to repay this energetic imbalance through acts of service, support, or learning." },
    YangCard: { title: "Yang (Positive Karma) Card", mantra: "I receive", description: "Yang Card represents a karmic credit owed to you. People whose Birth Card is your Yang Card are in your life to repay a debt to you, often appearing as benefactors, supporters, or sources of positive opportunities." },
};

const MUNDANE_ORDER_DATA = {
    ThreeHearts: { yin: 'AceHearts', yang: 'QueenClubs' },
    AceClubs: { yin: 'TwoHearts', yang: 'TwoHearts' },
    QueenClubs: { yin: 'ThreeHearts', yang: 'TenDiamonds' },
    TenSpades: { yin: 'FourHearts', yang: 'QueenHearts' },
    FiveClubs: { yin: 'FiveHearts', yang: 'FourClubs' },
    ThreeDiamonds: { yin: 'SixHearts', yang: 'QueenDiamonds' },
    AceSpades: { yin: 'SevenHearts', yang: 'TwoClubs' },
    SevenHearts: { yin: 'EightHearts', yang: 'AceSpades' },
    SevenDiamonds: { yin: 'NineHearts', yang: 'NineHearts' },
    FiveSpades: { yin: 'TenHearts', yang: 'FourDiamonds' },
    JackHearts: { yin: 'JackHearts', yang: 'JackHearts' },
    NineClubs: { yin: 'QueenHearts', yang: 'SixDiamonds' },
    NineSpades: { yin: 'KingHearts', yang: 'SixSpades' },
    TwoHearts: { yin: 'AceClubs', yang: 'AceClubs' },
    KingHearts: { yin: 'TwoClubs', yang: 'NineSpades' },
    KingDiamonds: { yin: 'ThreeClubs', yang: 'SevenSpades' },
    SixHearts: { yin: 'FourClubs', yang: 'ThreeDiamonds' },
    FourClubs: { yin: 'FiveClubs', yang: 'SixHearts' },
    TwoDiamonds: { yin: 'SixClubs', yang: 'AceDiamonds' },
    JackSpades: { yin: 'SevenClubs', yang: 'TenClubs' },
    EightClubs: { yin: 'EightClubs', yang: 'EightClubs' },
    SixDiamonds: { yin: 'NineClubs', yang: 'ThreeSpades' },
    FourSpades: { yin: 'TenClubs', yang: 'FourHearts' },
    TenHearts: { yin: 'JackClubs', yang: 'FiveSpades' },
    TenDiamonds: { yin: 'QueenClubs', yang: 'QueenSpades' },
    EightSpades: { yin: 'KingClubs', yang: 'SixClubs' },
    AceHearts: { yin: 'AceDiamonds', yang: 'ThreeHearts' },
    AceDiamonds: { yin: 'TwoDiamonds', yang: 'AceHearts' },
    QueenDiamonds: { yin: 'ThreeDiamonds', yang: 'NineDiamonds' },
    FiveHearts: { yin: 'FourDiamonds', yang: 'FiveClubs' },
    ThreeClubs: { yin: 'FiveDiamonds', yang: 'KingDiamonds' },
    ThreeSpades: { yin: 'SixDiamonds', yang: 'JackDiamonds' },
    NineHearts: { yin: 'SevenDiamonds', yang: 'SevenDiamonds' },
    SevenClubs: { yin: 'EightDiamonds', yang: 'JackSpades' },
    FiveDiamonds: { yin: 'NineDiamonds', yang: 'ThreeClubs' },
    QueenSpades: { yin: 'TenDiamonds', yang: 'EightDiamonds' },
    JackClubs: { yin: 'JackDiamonds', yang: 'TenHearts' },
    NineDiamonds: { yin: 'QueenDiamonds', yang: 'FiveDiamonds' },
    SevenSpades: { yin: 'KingDiamonds', yang: 'EightHearts' },
    TwoClubs: { yin: 'AceSpades', yang: 'KingHearts' },
    KingClubs: { yin: 'TwoSpades', yang: 'EightSpades' },
    JackDiamonds: { yin: 'ThreeSpades', yang: 'JackClubs' },
    FourHearts: { yin: 'FourSpades', yang: 'TenSpades' },
    FourDiamonds: { yin: 'FiveSpades', yang: 'FiveHearts' },
    TwoSpades: { yin: 'SixSpades', yang: 'KingClubs' },
    EightHearts: { yin: 'SevenSpades', yang: 'SevenHearts' },
    SixClubs: { yin: 'EightSpades', yang: 'TwoDiamonds' },
    SixSpades: { yin: 'NineSpades', yang: 'TwoSpades' },
    QueenHearts: { yin: 'TenSpades', yang: 'NineClubs' },
    TenClubs: { yin: 'JackSpades', yang: 'FourSpades' },
    EightDiamonds: { yin: 'QueenSpades', yang: 'SevenClubs' },
    KingSpades: { yin: 'KingSpades', yang: 'KingSpades' },
};

// --- DOM ELEMENTS ---
const birthCardForm = document.getElementById('birth-card-form') as HTMLFormElement;
const loadingDiv = document.getElementById('loading');
const resultsSection = document.getElementById('results-section');
const readingSummaryDiv = document.getElementById('reading-summary');
const birthCardContainer = document.getElementById('birth-card-container');
const personalHandContainer = document.getElementById('personal-hand-container');
const karmaCardsContainer = document.getElementById('karma-cards-container');
const aiSection = document.getElementById('ai-section');
const aiForm = document.getElementById('ai-form') as HTMLFormElement;
const aiLoading = document.getElementById('ai-loading');
const aiResponseDiv = document.getElementById('ai-response');

let currentReading = null;
let ai;

// --- INITIALIZATION ---
try {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
} catch (error) {
    console.error("Failed to initialize GoogleGenAI:", error);
    // Display a user-friendly error message
    const inputSection = document.getElementById('input-section');
    if (inputSection) {
        inputSection.innerHTML = `<p style="color: var(--accent-color); text-align: center;">Error: Could not connect to the AI service. Please check your API key and refresh the page.</p>`;
    }
}


// --- FUNCTIONS ---

/**
 * Calculates the Solar Value based on the provided month and day.
 * @param month The month of birth (1-12).
 * @param day The day of birth (1-31).
 * @returns The calculated Solar Value (0-52).
 */
function calculateSolarValue(month, day) {
    const value = 55 - ((month * 2) + day);
    // Handle Dec 31 which results in 0, and Feb 29 (leap day joker)
    // The formula handles Dec 31 correctly. For simplicity, we won't specifically handle Feb 29
    // as it also maps to Joker, and date input handles leap years.
    return value >= 0 && value <= 52 ? value : null;
}

/**
 * Calculates the complete reading for a given birth date.
 * @param birthDate The Date object for the birth date.
 * @returns An object containing the full reading.
 */
function calculateReading(birthDate) {
    const month = birthDate.getUTCMonth() + 1;
    const day = birthDate.getUTCDate();

    const solarValue = calculateSolarValue(month, day);
    if (solarValue === null) return null;

    const birthCard = SOLAR_VALUE_TO_CARD[solarValue];
    const birthCardId = birthCard.id;

    // Find personal hand
    const birthCardIndexInMundane = MUNDANE_SPREAD.indexOf(birthCardId);
    if (birthCardIndexInMundane === -1) return null;

    const personalHandIds = [];
    for (let i = 1; i <= 13; i++) {
        personalHandIds.push(MUNDANE_SPREAD[(birthCardIndexInMundane + i) % MUNDANE_SPREAD.length]);
    }
    const personalHand = personalHandIds.map(id => SOLAR_VALUE_TO_CARD[CARD_ID_TO_SOLAR_VALUE[id]]);

    // Find Karma Cards
    const karmicData = MUNDANE_ORDER_DATA[birthCardId];
    const yinCard = karmicData ? SOLAR_VALUE_TO_CARD[CARD_ID_TO_SOLAR_VALUE[karmicData.yin]] : null;
    const yangCard = karmicData ? SOLAR_VALUE_TO_CARD[CARD_ID_TO_SOLAR_VALUE[karmicData.yang]] : null;

    return {
        birthCard,
        personalHand,
        yinCard,
        yangCard,
    };
}


/**
 * Creates the HTML for a single card display.
 * @param card The card object.
 * @param positionData The object containing title, mantra, and description.
 * @returns An HTML string for the card.
 */
function createCardHTML(card, positionData) {
    if (!card) return '<div class="card"><p>Card not found.</p></div>';
    const suitInfo = SUITS[card.suit] || { unicode: '', color: 'black' };
    return `
        <div class="card">
            <div class="card-header">
                <div class="card-title-group">
                    <h3 class="card-title">${positionData.title}</h3>
                    <p class="card-name">${card.name}</p>
                </div>
                <div class="card-symbol ${suitInfo.color}">${card.rank}${suitInfo.unicode}</div>
            </div>
            <div class="card-content">
                <p class="mantra">"${positionData.mantra}"</p>
                <p>${positionData.description}</p>
            </div>
        </div>
    `;
}

/**
 * Renders the entire reading to the DOM.
 * @param reading The reading object.
 */
function renderReading(reading) {
    // Reading Summary
    readingSummaryDiv.innerHTML = `Your birth on <strong>${new Date(birthCardForm.birthdate.value).toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric', year: 'numeric' })}</strong> has revealed your sacred blueprint.`;

    // Birth Card
    birthCardContainer.innerHTML = createCardHTML(reading.birthCard, POSITION_MEANINGS.BirthCard);

    // Personal Hand
    const handPositions = ['SunCard', 'MoonCard', 'MarsCard', 'MercuryCard', 'JupiterCard', 'VenusCard', 'SaturnCard', 'RahuCard', 'KetuCard', 'EclipticCard', 'UranusCard', 'NeptuneCard', 'PlutoCard'];
    personalHandContainer.innerHTML = reading.personalHand.map((card, index) =>
        createCardHTML(card, POSITION_MEANINGS[handPositions[index]])
    ).join('');

    // Karma Cards
    karmaCardsContainer.innerHTML = `
        ${createCardHTML(reading.yinCard, POSITION_MEANINGS.YinCard)}
        ${createCardHTML(reading.yangCard, POSITION_MEANINGS.YangCard)}
    `;

    resultsSection.classList.remove('hidden');
    aiSection.classList.remove('hidden');
}


// --- EVENT HANDLERS ---

/**
 * Handles the submission of the birth date form.
 */
async function handleBirthCardSubmit(event) {
    event.preventDefault();
    loadingDiv.classList.remove('hidden');
    resultsSection.classList.add('hidden');
    aiSection.classList.add('hidden');
    aiResponseDiv.innerHTML = '';


    const birthdateValue = (document.getElementById('birthdate') as HTMLInputElement).value;
    if (!birthdateValue) {
        alert("Please enter a valid date.");
        loadingDiv.classList.add('hidden');
        return;
    }

    // The input value is like 'YYYY-MM-DD'. new Date() parses this as local time.
    // To treat it as UTC, we add 'T00:00:00'
    const birthDate = new Date(birthdateValue + 'T00:00:00');

    currentReading = calculateReading(birthDate);

    if (currentReading) {
        renderReading(currentReading);
    } else {
        readingSummaryDiv.textContent = "Could not calculate your reading for the selected date. Please try another.";
        resultsSection.classList.remove('hidden');
    }

    loadingDiv.classList.add('hidden');
}

/**
 * Handles the submission of the AI query form.
 */
async function handleAiSubmit(event) {
    event.preventDefault();
    if (!currentReading || !ai) return;

    const questionInput = document.getElementById('ai-question') as HTMLTextAreaElement;
    const question = questionInput.value.trim();
    if (!question) {
        aiResponseDiv.innerHTML = "<p>Please ask a question.</p>";
        return;
    }

    aiLoading.classList.remove('hidden');
    aiResponseDiv.innerHTML = '';

    const systemInstruction = `You are chaplA.i.n, a Cardology Cartomancy Expert. You provide concise and insightful interpretations based *only* on the provided card reading from the "Cards of Cultivation" system.`;

    const userContent = `**My Reading Summary:**
- Birth Card: ${currentReading.birthCard.name}
- Sun Card: ${currentReading.personalHand[0].name}
- Moon Card: ${currentReading.personalHand[1].name}
- Mars Card: ${currentReading.personalHand[2].name}
- Mercury Card: ${currentReading.personalHand[3].name}
- Jupiter Card: ${currentReading.personalHand[4].name}
- Venus Card: ${currentReading.personalHand[5].name}
- Saturn Card: ${currentReading.personalHand[6].name}
- Rahu Card: ${currentReading.personalHand[7].name}
- Ketu Card: ${currentReading.personalHand[8].name}
- Ecliptic Card: ${currentReading.personalHand[9].name}
- Uranus Card: ${currentReading.personalHand[10].name}
- Neptune Card: ${currentReading.personalHand[11].name}
- Pluto Card: ${currentReading.personalHand[12].name}
- Yin (Negative Karma) Card: ${currentReading.yinCard.name}
- Yang (Positive Karma) Card: ${currentReading.yangCard.name}

**My Question:**
${question}`;


    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [{ parts: [{ text: userContent }] }],
            config: {
                systemInstruction: systemInstruction,
            },
        });
        const text = response.text;
        aiResponseDiv.textContent = text;
    } catch (error) {
        console.error("Error with Gemini API:", error);
        aiResponseDiv.innerHTML = `<p style="color: var(--accent-color);">An error occurred while consulting chaplA.i.n. Please try again later.</p><p style="font-size: 0.8em; opacity: 0.7;">Error details: ${error.message || 'Unknown error'}</p>`;
    } finally {
        aiLoading.classList.add('hidden');
    }
}


// --- ATTACH EVENT LISTENERS ---
if (birthCardForm) {
    birthCardForm.addEventListener('submit', handleBirthCardSubmit);
}
if (aiForm) {
    aiForm.addEventListener('submit', handleAiSubmit);
}
