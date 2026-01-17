json.extract! task, :id, :name, :done, :due_date, :created_at, :updated_at
json.url task_url(task, format: :json)
