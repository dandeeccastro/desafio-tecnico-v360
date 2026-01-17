class CreateTasks < ActiveRecord::Migration[8.1]
  def change
    create_table :tasks do |t|
      t.string :name
      t.boolean :done, default: false
      t.datetime :due_date

      t.timestamps
    end
  end
end
