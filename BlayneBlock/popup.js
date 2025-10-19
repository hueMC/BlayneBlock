<!DOCTYPE html>
<html>
<head>
  <title>HTML AdBlock</title>
  <style>
    body {
      font-family: sans-serif;
      padding: 10px;
      width: 200px;
    }
    h1 {
      font-size: 16px;
    }
    button {
      margin-top: 10px;
      width: 100%;
      padding: 6px;
    }
  </style>
</head>
<body>
  <h1>AdBlocker</h1>
  <p>Status: <span id="status">Enabled</span></p>
  <button id="toggle">Disable</button>

  <script src="popup.js"></script>
</body>
</html>
