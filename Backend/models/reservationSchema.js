import mongoose from 'mongoose';
import validator from 'validator';


const reservationSchema = new mongoose.Schema({
    firstName:{
        type : String,
        required:true,
        minLength : [3,"firstName must contain at least 3 characters"],
        maxLength : [38,"firstName must contain at most 38 characters"],

            },
            lastName:{
        type : String,
        required:true,
        minLength : [3,"firstName must contain at least 3 characters"],
        maxLength : [38,"firstName must contain at most 38 characters"],

            },

        email:{
            type:String,
            required:true,
            validate : [validator.isEmail,"provide a valid email address"],
        
            },
            phone:{
        type : String,
        required:true,
        minLength : [10,"phone number mustcontain only 10 digits"],
        maxLength : [10,"phone number must contain at most 10 digits"],

            },
            time: {
                type: String,
                required: true,

            },
            date: {
                type: String,
                required: true,
            },

});

export const Reservation = mongoose.model('Reservation',reservationSchema);

