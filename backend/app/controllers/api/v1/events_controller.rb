class Api::V1::EventsController < ApplicationController
    # GET /api/v1/events
    def index
      # Organizatör ve konuşmacıları önyükle
      @events = Event.all.includes(:organizer, :speakers) 
      render json: @events, include: [:organizer, :speakers]
    end
  
    # GET /api/v1/events/:id
    def show
      @event = Event.find(params[:id])
      # Tüm ilişkili verileri (tickets ve ticket'ın user'ı dahil) iç içe göster
      render json: @event, include: [
        :organizer, 
        :speakers, 
        tickets: { 
          include: [:user] 
        }
      ]
    rescue ActiveRecord::RecordNotFound
      render json: { error: "Etkinlik bulunamadı" }, status: :not_found
    end
  end