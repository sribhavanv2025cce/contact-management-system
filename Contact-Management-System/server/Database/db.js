import mongoose from 'mongoose'

    export const db = async () => {
        try {
            await mongoose.connect('mongodb+srv://Sribhavan:GULN66jEWhMXuhw2@cluster0.tvyvihq.mongodb.net/')

            console.log('Database connected successfully')
        }
        catch (error) {
            console.log('Database connectivity failed')
            console.log(error.message)
            throw error
        }
    }