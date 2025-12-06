const express = require('express');
const db = require('./db');
const app = express();

app.get('/produk', (req, res) => {
    db.query('SELECT * FROM produk', (err, result) => {
        if (err) throw err;
        res.json(result);
    });
});
app.listen(3000, () => console.log('server berjalan diport 3000'));

app.post('/produk', (req, res) => {
    const {nama, harga} = req.body;

    db.query(
        'INSERT INTO produk (nama_produk, jml_stock, harga) VALUES (?, ?, ?)',
        [NAMA_PROSUK, Jml_stock, harga],
        (err, result) => {
            if (err) throw err;
            res.json({
                message: 'produk ditambahkan!',
                id: result.insertId
            });
        }
    );
});


app.put('/produk/:id', (req, res) => {
    const { nama, harga } = req.body;
    const id = req.params.id;

    db.query(
        'UPDATE produk SET nama_produk=?, jml_stock=?, harga=? WHERE ID=?',
        [nama_produk, jml_stock, harga, id],
        (err) => {
            if (err) throw err;
            res.send(`produk ID  ${id} berhasil diupdate`);
        }
    );
});

app.delete('/produk/:id', (req, res) => {
    const id = req.params.id;

    db.query(
        'DELETE FROM produk WHERE id=?',
        [id],
        (err) => {
            if (err) throw err;
            res.send(`produk ID  ${id} berhasil dihapus`);
        }
    );
});