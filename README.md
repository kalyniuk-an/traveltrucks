# TravelTrucks

A web application for **TravelTrucks**, a camper rental company. Users can browse the camper
catalog, filter campers by location and characteristics, view detailed information about each camper
and send a booking request.

- **Live demo:** [traveltrucks-virid.vercel.app](https://traveltrucks-virid.vercel.app/)
- **Repository:** [github.com/kalyniuk-an/traveltrucks](https://github.com/kalyniuk-an/traveltrucks)

## Features

- **Home page** with a hero banner and a call-to-action button that leads to the catalog.
- **Camper catalog**
  - list of campers loaded from the backend;
  - server-side filtering via query parameters: location (text), camper form, engine and
    transmission (one option per group);
  - filter options are loaded from the API;
  - "Load more" pagination: 4 campers per request, active filters are preserved;
  - empty state when no campers match the filters;
  - each card has a "Show more" button that opens the camper page in a new tab.
- **Camper details page**
  - image gallery with thumbnails (Swiper);
  - full camper information: price, rating, location, description, features and vehicle
    specifications;
  - user reviews with a five-star rating;
  - booking form with validation; the request is sent to the backend and a success notification is
    shown.
- **Loaders** during all asynchronous requests.
- **Custom 404 and error pages.**
- **SEO:** page titles and descriptions, including dynamic metadata for each camper.

## Tech stack

| Area                 | Technology                                                                                          |
| -------------------- | --------------------------------------------------------------------------------------------------- |
| Framework            | [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://react.dev/)                      |
| Language             | TypeScript                                                                                          |
| Data fetching        | [TanStack Query](https://tanstack.com/query) (`useInfiniteQuery`), [Axios](https://axios-http.com/) |
| State management     | [Zustand](https://zustand.docs.pmnd.rs/)                                                            |
| Forms and validation | [Formik](https://formik.org/), [Yup](https://github.com/jquense/yup)                                |
| Gallery              | [Swiper](https://swiperjs.com/)                                                                     |
| Icons                | [React Icons](https://react-icons.github.io/react-icons/)                                           |
| Notifications        | [React Hot Toast](https://react-hot-toast.com/)                                                     |
| Styling              | CSS Modules                                                                                         |
| Code quality         | ESLint, Prettier                                                                                    |
| Deployment           | [Vercel](https://vercel.com/)                                                                       |

## Pages

| Route                 | Description                                            |
| --------------------- | ------------------------------------------------------ |
| `/`                   | Home page with a hero banner                           |
| `/catalog`            | Camper catalog with filters and "Load more" pagination |
| `/catalog/[camperId]` | Camper details, gallery, reviews and booking form      |

## Getting started

### Requirements

- [Node.js](https://nodejs.org/) 20.9 or later
- npm

### Installation

```bash
git clone https://github.com/kalyniuk-an/traveltrucks.git
cd traveltrucks
npm install
```

### Running the project

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available scripts

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Build the production version |
| `npm start`     | Run the production build     |
| `npm run lint`  | Check the code with ESLint   |

## Usage

1. On the home page, click **View Now** to open the catalog.
2. In the catalog, enter a city and/or choose a camper form, engine and transmission, then click
   **Search**.
3. Click **Load more** to load the next 4 campers that match the active filters.
4. Click **Clear filters** to reset all filters.
5. Click **Show more** on a camper card to open its details in a new tab.
6. On the camper page, browse the gallery, read the reviews and fill in the booking form.

## API

Data is provided by the [Campers API](https://campers-api.goit.study/docs).

| Method | Endpoint                               | Description                                 |
| ------ | -------------------------------------- | ------------------------------------------- |
| `GET`  | `/campers`                             | List of campers with pagination and filters |
| `GET`  | `/campers/filters`                     | Available filter options                    |
| `GET`  | `/campers/{camperId}`                  | Camper details                              |
| `GET`  | `/campers/{camperId}/reviews`          | Camper reviews                              |
| `POST` | `/campers/{camperId}/booking-requests` | Booking request                             |

## Project structure

```
app/                  # Routes (App Router)
  catalog/            # Catalog page
    [camperId]/       # Camper details page
components/           # Reusable UI components
constants/            # Static data (amenity labels)
lib/
  api.ts              # API requests
  utils.ts            # Helper functions
  store/              # Zustand store for filters
types/                # TypeScript types
public/               # Static assets
```

## Author

**Anastasiia Kalyniuk** (Amat)

- GitHub: [@kalyniuk-an](https://github.com/kalyniuk-an)
