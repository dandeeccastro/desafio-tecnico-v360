class Collection < ApplicationRecord
  has_many :tasks, -> { order(created_at: :desc) }, dependent: :destroy
  belongs_to :user
end
