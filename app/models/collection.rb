class Collection < ApplicationRecord
  has_many :tasks, -> { order(updated_at: :desc)}
end
