# app/controllers/api/v1/users_controller.rb

class Api::V1::UsersController < ApplicationController
  def index
    @users = User.all
    render json: @users, status: :ok
  end
end