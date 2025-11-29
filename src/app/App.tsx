import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CreateEventPage } from '../features/events/pages/CreateEventPage';
import { EventDetailPage } from '../features/events/pages/EventDetailPage';
import { MyEventsPage } from '../features/events/pages/MyEventsPage';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<CreateEventPage />} />
                <Route path="/event/:id" element={<EventDetailPage />} />
                <Route path="/my-events" element={<MyEventsPage />} />
                <Route path="/edit/:id" element={<CreateEventPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
