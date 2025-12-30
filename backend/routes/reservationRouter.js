import express from 'express';
import { 
    createReservation, 
    listReservations, 
    getReservationsByDate,
    singleReservation, 
    updateReservationStatus, 
    deleteReservation 
} from '../controllers/reservationControllers.js';

const reservationRouter = express.Router();

reservationRouter.post('/create', createReservation);
reservationRouter.get('/list', listReservations);
reservationRouter.get('/date/:date', getReservationsByDate);
reservationRouter.get('/:id', singleReservation);
reservationRouter.put('/update/:id', updateReservationStatus);
reservationRouter.delete('/delete/:id', deleteReservation);

export default reservationRouter;
