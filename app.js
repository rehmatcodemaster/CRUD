const express = require('express');
const app = express();
const userModel = require('./usermodel');

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/create', async (req, res) => {
    try {
        let createdUser = await userModel.create({
            name: 'John Doe',
            username: 'johndoe',
            email: 'john@example.com'
        });
        res.send(createdUser);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error creating user');
    }
});


app.get('/Update', async (req, res) => {
    userModel.findOneAndUpdate(
        { name: 'John Doe' }, // Filter
        { email: 'john.updated@example.com' }, // Update
        { new: true } // Return the updated document
    ).then(updatedUser => {
        res.send(updatedUser);
    }).catch(err => {
        console.error(err);
        res.status(500).send('Error updating user');
    });
});

app.get('/read', async (req, res) => {
    userModel.find({ name: 'John Doe' }).then(users => {
        res.send(users);
    }).catch(err => {
        console.error(err);
        res.status(500).send('Error reading users');
    });
});

app.get('/delete', async (req, res) => {
    userModel.findOneAndDelete({ name: 'John Doe' }).then(deletedUser => {
        res.send(deletedUser);
    }).catch(err => { 
        console.error(err);
        res.status(500).send('Error deleting user');
    });
});

app.listen(3000, () => {
    console.log('Example app listening on port 3000!');
});