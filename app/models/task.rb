class Task < ApplicationRecord
  belongs_to :collection, optional: true
end
