# CafeCompass server

## Run
    cd server
    npm install express mongoose dotenv cors
    cp .env.example .env      # then edit MONGODB_URI
    npm run dev               # http://localhost:5000/api/health

## How a request flows
    URL -> routes/ -> middleware/ -> controllers/ -> services/ -> models/ -> MongoDB
    any error, at any step -> middleware/errorHandler.js -> { success: false, error: {...} }

| Layer | Job | Must NOT |
|---|---|---|
| routes | map a URL to a controller function | contain logic |
| middleware | check login / validate input | talk to the database |
| controllers | read req, call a service, send the response | build database queries |
| services | the real work: filtering, scoring, rules | touch req or res |
| models | Mongoose schemas, one per collection | contain business rules |

## Adding a feature (same 5 steps every time)
1. models/Thing.js            the schema
2. services/thing.service.js  the logic
3. controllers/thing.controller.js
4. routes/thing.routes.js
5. routes/index.js            router.use('/things', thingRoutes)

## Responses
    success: { "success": true, "data": ..., "meta": {...} }
    error:   { "success": false, "error": { "code": "NOT_FOUND", "message": "..." } }
Raise an error anywhere with: throw new ApiError(404, 'Café not found')

## Accounts (step 3)
    POST /api/auth/register  { name, email, password }   -> 201, sets the login cookie
    POST /api/auth/login     { email, password }         -> 200, sets the login cookie
    POST /api/auth/logout                                -> clears the cookie
    GET  /api/auth/me                                    -> the logged-in user, or 401
Sessions last 60 days and renew automatically while the user keeps using the app (middleware/auth.js).
The login token is a JWT in an httpOnly cookie (utils/authCookie.js). Protect any route with
`requireAuth` (middleware/auth.js); the user is then on req.user.

## My account (step 4), all need login
    PATCH  /api/me                     { name?, city? }
    GET    /api/me/saved               saved cafés          DELETE /api/me/saved        clear all
    PUT    /api/me/saved/:cafeId       save (safe to repeat) DELETE /api/me/saved/:cafeId unsave
    POST   /api/me/saved/merge         { ids: [...] } add a guest's local saves after login
    GET    /api/me/recent              recently viewed       DELETE /api/me/recent       clear
    PUT    /api/me/recent/:cafeId      mark viewed (moves to the front, keeps 8)
The login response (/api/auth/login, /register, /me) already includes the user's `saved` and `recent` id lists.

## Reviews (step 5)
    GET    /api/cafes/:id/reviews?sort=newest|highest|lowest&page=&limit=   public
    POST   /api/cafes/:id/reviews            { rating: 1-5, text: 10-1000 chars }   login, one per café
    PATCH  /api/cafes/:id/reviews/:reviewId  { rating?, text? }                     login, own review only
    DELETE /api/cafes/:id/reviews/:reviewId                                         login, own review only
A café's `rating` and `reviews` are recalculated from real reviews on every change; with none, they fall back to the sample numbers.
`npm run seed` is now safe to re-run: it updates cafés in place instead of deleting them.

## Recommendations (step 6)
    POST /api/recommendations   public
    { moods?: ["calm"], purposes?: ["work"], ambience?: ["nature"], noise?: "quiet", budget?: 1-3,
      maxKm?: 5, origin?: { lat, lng }, text?: "...", city?: "Thane" }
At least one preference is needed. `maxKm` needs `origin` (the browser's location; the server never stores it).
Returns up to 6 results: { cafe, level, score, matched, reasons, drawbacks, distanceKm }.
The scoring is in services/recommendation.service.js and the keyword rules in utils/moodRules.js.
It is a mock (weighted tag matching). Swap recommend() for a real AI service later; the response shape stays.

## Photo uploads (step 7), login required
Photos go from the browser straight to Cloudinary; our server only signs the permission slip and records the result.
    1. POST /api/uploads/sign               -> { cloudName, apiKey, timestamp, folder, allowed_formats, signature, uploadUrl }
    2. browser POSTs the file + those fields to uploadUrl (Cloudinary replies with public_id, version, format, signature)
    3. POST /api/me/photos { publicId, version, format, signature, width?, height? }   -> saved after the server verifies it
    GET /api/me/photos   list      DELETE /api/me/photos/:photoId   remove (also deletes it from Cloudinary)
Limit: 12 photos per user. Without Cloudinary keys in .env these routes answer 503.
