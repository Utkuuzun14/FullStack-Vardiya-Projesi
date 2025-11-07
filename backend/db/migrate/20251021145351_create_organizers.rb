class CreateOrganizers < ActiveRecord::Migration[8.0]
  def change
    create_table :organizers do |t|
      t.string :name
      t.string :contact_email

      t.timestamps
    end
  end
end
