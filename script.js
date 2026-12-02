

const tours = [
    {
        id: 1,
        title: "Иссык-Куль — жемчужина Тянь-Шаня",
        category: "Озёра",
        price: 4500,
        duration: "2 дня",
        location: "Иссык-Куль",
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900",
        description: "Отдых у озера, красивые пейзажи и знакомство с природой."
    },
    {
        id: 2,
        title: "Ала-Арча — мир гор",
        category: "Горы",
        price: 3200,
        duration: "1 день",
        location: "Ала-Арча",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900",
        description: "Горные виды, прогулки и свежий воздух."
    },
    {
        id: 3,
        title: "Сон-Куль — путешествие к традициям",
        category: "Культура",
        price: 6000,
        duration: "3 дня",
        location: "Сон-Куль",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900",
        description: "Знакомство с кочевой культурой и высокогорным озером."
    },
    {
        id: 4,
        title: "Кель-Суу — высокогорное приключение",
        category: "Озёра",
        price: 7500,
        duration: "3 дня",
        location: "Кель-Суу",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
        description: "Невероятные горные пейзажи и бирюзовая вода."
    },
    {
        id: 5,
        title: "Бишкек — знакомство с городом",
        category: "Культура",
        price: 2500,
        duration: "1 день",
        location: "Бишкек",
        image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900",
        description: "Архитектура, городские достопримечательности и история."
    },
    {
        id: 6,
        title: "Джети-Огуз — красные скалы",
        category: "Горы",
        price: 5000,
        duration: "2 дня",
        location: "Джети-Огуз",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900",
        description: "Знаменитые скалы, горные долины и красивые виды."
    }
];


// 2. SELECT ELEMENTS

const tourContainer = document.getElementById("tourContainer");
const tourSearch = document.getElementById("tourSearch");
const tourFilter = document.getElementById("tourFilter");
const emptyTours = document.getElementById("emptyTours");
const bookingTour = document.getElementById("bookingTour");


// 3. RENDER TOUR CARDS

function renderTours(list) {
    if (!tourContainer) return;

    tourContainer.innerHTML = list.map(tour => 
        <div class="col-md-6 col-lg-4">
            <article class="card">
                <img
                    src="${tour.image}"
                    class="card-img-top"
                    alt="${tour.location}"
                    loading="lazy"
                >

                <div class="card-body d-flex flex-column">
                    <span class="badge text-bg-warning align-self-start mb-2">
                        ${tour.category}
                    </span>

                    <h3 class="card-title h5">${tour.title}</h3>

                    <p class="card-text">${tour.description}</p>

                    <p class="mb-2">
                        <strong>Продолжительность:</strong> ${tour.duration}
                    </p>

                    <p class="mb-3">
                        <strong>Стоимость:</strong> ${tour.price.toLocaleString("ru-RU")} сом
                    </p>

                    <button
                        class="btn btn-outline-success mt-auto"
                        type="button"
                        data-tour-id="${tour.id}"
                    >
                        Выбрать тур
                    </button>
                </div>
            </article>
        </div>
    ).join("");

    if (emptyTours) {
        emptyTours.classList.toggle("d-none", list.length !== 0);
    }
}


// 4. FILL BOOKING SELECT

function fillBookingSelect() {
    if (!bookingTour) return;
    const options = tours.map(tour => 
        <option value="${tour.id}">
            ${tour.location} — ${tour.title}
        </option>
    ).join("");

    bookingTour.innerHTML =
        '<option value="">Выберите направление</option>' + options;
}


// 5. SEARCH AND FILTER

function filterTours() {
    const searchText = tourSearch.value.toLowerCase().trim();
    const selectedCategory = tourFilter.value;

    const filteredTours = tours.filter(tour => {
        const matchesSearch =
            tour.title.toLowerCase().includes(searchText) ||
            tour.location.toLowerCase().includes(searchText) ||
            tour.description.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            tour.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    renderTours(filteredTours);
}

if (tourSearch) {
    tourSearch.addEventListener("input", filterTours);
}

if (tourFilter) {
    tourFilter.addEventListener("change", filterTours);
}


// 6. SELECT TOUR FROM CARD

if (tourContainer) {
    tourContainer.addEventListener("click", function(event) {
        const button = event.target.closest("[data-tour-id]");

        if (!button) return;

        const selectedId = button.dataset.tourId;

        if (bookingTour) {
            bookingTour.value = selectedId;
        }

        document.getElementById("booking").scrollIntoView({
            behavior: "smooth"
        });
    });
}


// 7. NOTIFICATION FUNCTION

function showMessage(element, message, success = true) {
    if (!element) return;

    element.textContent = message;
    element.style.color = success ? "#198754" : "#dc3545";

    setTimeout(() => {
        element.textContent = "";
    }, 3000);
}


// 8. SAFE LOCAL STORAGE HELPERS

function saveToStorage(key, value) {
    try {
        const oldData = JSON.parse(localStorage.getItem(key) || "[]");

        if (!Array.isArray(oldData)) {
            throw new Error("Некорректные данные");
        }

        oldData.push(value);

        localStorage.setItem(key, JSON.stringify(oldData));

        return true;
    } catch (error) {
        console.error("Ошибка сохранения:", error);
        return false;
    }
}


// 9. BOOKING FORM

const bookingForm = document.getElementById("bookingForm");
const bookingMessageBox = document.getElementById("bookingMessageBox");

if (bookingForm) {
    bookingForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (!bookingForm.checkValidity()) {
            bookingForm.reportValidity();
            return;
        }

        const selectedTour = tours.find(
            tour => String(tour.id) === bookingTour.value
        );

        if (!selectedTour) {
            showMessage(
                bookingMessageBox,
                "Пожалуйста, выберите тур.",
                false
            );
            return;
        }

        const booking = {
            name: document.getElementById("bookingName").value.trim(),
            email: document.getElementById("bookingEmail").value.trim(),
            tour: selectedTour.title,
            message: document.getElementById("bookingMessage").value.trim(),
            date: new Date().toLocaleString("ru-RU")
        };

        if (saveToStorage("mirageBookings", booking)) {
            showMessage(
                bookingMessageBox,
                "Заявка успешно сохранена! Это демонстрационный проект."
            );

            bookingForm.reset();
        } else {
            showMessage(
                bookingMessageBox,
                "Не удалось сохранить заявку. Попробуйте ещё раз.",
                false
            );
        }
    });
}


// 10. NEWSLETTER FORM

const newsletterForm = document.getElementById("newsletterForm");
const newsletterMessage = document.getElementById("newsletterMessage");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", function(event) {
        event.preventDefault();
        if (!newsletterForm.checkValidity()) {
            newsletterForm.reportValidity();
            return;
        }

        const email = document.getElementById("newsletterEmail")
            .value.trim();

        if (saveToStorage("mirageSubscribers", {
            email: email,
            date: new Date().toLocaleString("ru-RU")
        })) {
            showMessage(
                newsletterMessage,
                "Спасибо за подписку!"
            );

            newsletterForm.reset();
        } else {
            showMessage(
                newsletterMessage,
                "Не удалось сохранить подписку.",
                false
            );
        }
    });
}


// 11. CONTACT FORM

const contactForm = document.getElementById("contactForm");
const contactMessage = document.getElementById("contactMessage");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const messageData = {
            name: document.getElementById("contactName").value.trim(),
            email: document.getElementById("contactEmail").value.trim(),
            message: document.getElementById("contactText").value.trim(),
            date: new Date().toLocaleString("ru-RU")
        };

        if (saveToStorage("mirageMessages", messageData)) {
            showMessage(
                contactMessage,
                "Сообщение сохранено! Спасибо."
            );

            contactForm.reset();
        } else {
            showMessage(
                contactMessage,
                "Не удалось сохранить сообщение.",
                false
            );
        }
    });
}


// 12. CURRENT YEAR

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// 13. INITIALIZE WEBSITE

renderTours(tours);
fillBookingSelect();

console.log("MIRAGE TRAVEL website is ready!");