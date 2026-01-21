class AddUserReferenceToCollection < ActiveRecord::Migration[8.1]
  def change
    add_reference :collections, :user, null: false, foreign_key: true
  end
end
