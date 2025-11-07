class CreateJoinTableSpeakerEvent < ActiveRecord::Migration[8.0]
  def change
    create_join_table :speakers, :events do |t|
      # t.index [:speaker_id, :event_id]
      # t.index [:event_id, :speaker_id]
    end
  end
end
