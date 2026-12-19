<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});
Route::get('/hello',function(){
    return response()->json([
        'success'=>true,
        'message'=>'Welcome to ecobazar backend'
    ]);
});