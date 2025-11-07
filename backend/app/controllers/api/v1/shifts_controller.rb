# app/controllers/api/v1/shifts_controller.rb (GÜNCELLENMİŞ HALİ)

class Api::V1::ShiftsController < ApplicationController
  # GÜNCELLEME: set_event metodu artık SADECE :create için çalışacak.
  # :index metodu artık bir event_id'ye ihtiyaç duymayabilir.
  before_action :set_event, only: [:create]

  # GET /api/v1/events/:event_id/shifts  (Eski rotamız)
  # GET /api/v1/shifts                  (Yeni eklediğimiz rota)
  def index
    # GÜNCELLEME: Hangi rotadan geldiğini kontrol et
    if params[:event_id]
      # 1. Eğer /events/:event_id/shifts'ten geldiyse (Eski yol):
      # set_event'i :index için kapattığımızdan @event'i burada bulmalıyız
      @event = Event.find(params[:event_id])
      @shifts = @event.shifts
    else
      # 2. Eğer /api/v1/shifts'ten geldiyse (Yeni yol):
      # Tüm vardiyaları getir (Contact sayfası için)
      @shifts = Shift.all
    end
    
    render json: @shifts, status: :ok
  rescue ActiveRecord::RecordNotFound
    # Eğer event_id ile gelinir ve event bulunamazsa hata ver
    render json: { error: "Event not found" }, status: :not_found
  end

  # POST /api/v1/events/:event_id/shifts
  # (Bu metodun çalışması için event_id ZORUNLU, o yüzden 'before_action'da bıraktık)
  def create
    @shift = @event.shifts.build(shift_params)

    if @shift.save
      render json: @shift, status: :created
    else
      render json: @shift.errors, status: :unprocessable_entity
    end
  end

  private

  def shift_params
    params.require(:shift).permit(:name, :start_time, :end_time)
  end

  def set_event
    @event = Event.find(params[:event_id])
  rescue ActiveRecord::RecordNotFound
    render json: { error: "Event not found" }, status: :not_found
  end
end