# app/controllers/api/v1/shift_assignments_controller.rb

class Api::V1::ShiftAssignmentsController < ApplicationController

  # POST /api/v1/shift_assignments
  def create
    @assignment = ShiftAssignment.new(assignment_params)

    if @assignment.save
      # Atama başarılıysa, atamanın kendisini ve 'ilişkili olduğu' 
      # kullanıcı (user) ve vardiya (shift) bilgilerini de dönelim.
      render json: @assignment.as_json(include: [:user, :shift]), status: :created
    else
      render json: @assignment.errors, status: :unprocessable_entity
    end
  end 

  private

  # Güvenlik için sadece user_id ve shift_id'ye izin ver
  def assignment_params
    params.require(:shift_assignment).permit(:user_id, :shift_id)
  end
end