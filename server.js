const port = 3001;
const express = require('express');
const app = express();

const pageStyle = `
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #f4f6f8;
      margin: 0;
      padding: 30px;
    }

    .card {
      max-width: 420px;
      margin: 40px auto;
      background: #ffffff;
      padding: 24px;
      border: 1px solid #d9d9d9;
      border-radius: 8px;
      text-align: center;
    }

    h1 {
      margin-top: 0;
      color: #1f2937;
    }

    label {
      display: block;
      margin-bottom: 8px;
      text-align: left;
    }

    input {
      width: 100%;
      padding: 10px;
      margin-bottom: 12px;
      border: 1px solid #c9c9c9;
      border-radius: 4px;
      box-sizing: border-box;
    }

    button {
      background: #2563eb;
      color: white;
      border: none;
      border-radius: 4px;
      padding: 10px 16px;
      cursor: pointer;
    }

    button:hover {
      background: #1d4ed8;
    }

    a {
      color: #2563eb;
      text-decoration: none;
    }
  </style>
`;

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Greeting App</title>
        ${pageStyle}
      </head>
      <body>
        <div class="card">
          <h1>Greeting Website</h1>
          <form action="/greet" method="POST">
            <label for="name">Enter your name:</label>
            <input id="name" name="name" type="text" required />
            <button type="submit">Get Greeting</button>
          </form>
        </div>
      </body>
    </html>
  `);
});

app.post('/greet', (req, res) => {
  const userName = (req.body.name || '').trim();
  const safeName = userName || 'Guest';

  res.send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Greeting</title>
        ${pageStyle}
      </head>
      <body>
        <div class="card">
          <h1>Hello ${safeName}</h1>
          <a href="/">Back</a>
        </div>
      </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Server started at port: ${port}`);
});



