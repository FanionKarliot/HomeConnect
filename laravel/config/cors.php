<?php

return [
    'paths' => ['api/*'],
    'allowed_origins' => ['http://localhost:5173'], // URL de React/Vite
    'allowed_methods' => ['*'],
    'allowed_headers' => ['*'],
    'supports_credentials' => true,

];
