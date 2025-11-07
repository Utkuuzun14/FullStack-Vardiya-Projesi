Rails.application.routes.draw do
  namespace :api do
    namespace :v1 do
      get "shift_assignments/create"

      resources :events, only: [:index, :show] do
        resources :shifts, only: [:index, :create]
      end

      resources :users, only: [:index]
      resources :shifts, only: [:index]

      # YENİ EKLENEN ROTA (Atama yapmak için):
      resources :shift_assignments, only: [:create]

    end
  end
end