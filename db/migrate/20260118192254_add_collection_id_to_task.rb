class AddCollectionIdToTask < ActiveRecord::Migration[8.1]
  def change
    add_reference :tasks, :collection, null: true, foreign_key: true
  end
end
