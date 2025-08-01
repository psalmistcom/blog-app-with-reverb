<?php

use App\Models\User;
use Illuminate\Support\Facades\Broadcast;

Broadcast::channel('post.{postId}', function (User $user, int $postId) {
    return ['id' => $user->id, 'name' => $user->name];
});
// Broadcast::channel('App.Models.User.{id}', function ($user, $id) {
//     return (int) $user->id === (int) $id;
// });
