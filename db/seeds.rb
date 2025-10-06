# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).

puts "Creating seed data..."

# Create admin user
admin = User.find_or_create_by(email: 'admin@aiflow.com') do |user|
  user.name = 'admin'
  user.password = 'password'
  user.password_confirmation = 'password'
  user.role = 'admin'
end

puts "Created admin user: #{admin.email} (password: password)"

# Create normal user
normal_user = User.find_or_create_by(email: 'user@aiflow.com') do |user|
  user.name = 'user'
  user.password = 'password'
  user.password_confirmation = 'password'
  user.role = 'user'
end

puts "Created normal user: #{normal_user.email} (password: password)"

# Create sample diagram for admin
if admin.persisted? && admin.diagrams.empty?
  sample_diagram_data = {
    "drawflow" => {
      "Home" => {
        "data" => {
          "1" => {
            "id" => 1,
            "name" => "input-node",
            "data" => {},
            "class" => "input",
            "html" => "<div class=\"drawflow-node bg-blue-100 dark:bg-blue-900 border-2 border-blue-300 dark:border-blue-700 rounded-lg p-3\">\n        <div class=\"font-semibold text-blue-800 dark:text-blue-200\">Data Input</div>\n        <div class=\"text-sm text-blue-600 dark:text-blue-400 mt-1\">User data or file upload</div>\n        <input type=\"text\" class=\"w-full mt-2 p-1 text-xs border rounded dark:bg-gray-700 dark:text-white\" value=\"User Input\" readonly>\n      </div>",
            "typenode" => false,
            "inputs" => {},
            "outputs" => { "output_1" => { "connections" => [ { "node" => "2", "output" => "input_1" } ] } },
            "pos_x" => 100,
            "pos_y" => 100
          },
          "2" => {
            "id" => 2,
            "name" => "process-node",
            "data" => {},
            "class" => "process",
            "html" => "<div class=\"drawflow-node bg-green-100 dark:bg-green-900 border-2 border-green-300 dark:border-green-700 rounded-lg p-3\">\n        <div class=\"font-semibold text-green-800 dark:text-green-200\">AI Processing</div>\n        <div class=\"text-sm text-green-600 dark:text-green-400 mt-1\">Natural Language Processing</div>\n        <input type=\"text\" class=\"w-full mt-2 p-1 text-xs border rounded dark:bg-gray-700 dark:text-white\" value=\"NLP Model\" readonly>\n      </div>",
            "typenode" => false,
            "inputs" => { "input_1" => { "connections" => [ { "node" => "1", "input" => "output_1" } ] } },
            "outputs" => { "output_1" => { "connections" => [ { "node" => "3", "output" => "input_1" } ] } },
            "pos_x" => 400,
            "pos_y" => 150
          },
          "3" => {
            "id" => 3,
            "name" => "output-node",
            "data" => {},
            "class" => "output",
            "html" => "<div class=\"drawflow-node bg-purple-100 dark:bg-purple-900 border-2 border-purple-300 dark:border-purple-700 rounded-lg p-3\">\n        <div class=\"font-semibold text-purple-800 dark:text-purple-200\">Result Output</div>\n        <div class=\"text-sm text-purple-600 dark:text-purple-400 mt-1\">Processed results</div>\n        <input type=\"text\" class=\"w-full mt-2 p-1 text-xs border rounded dark:bg-gray-700 dark:text-white\" value=\"Analysis Results\" readonly>\n      </div>",
            "typenode" => false,
            "inputs" => { "input_1" => { "connections" => [ { "node" => "2", "input" => "output_1" } ] } },
            "outputs" => {},
            "pos_x" => 700,
            "pos_y" => 200
          }
        }
      }
    }
  }

  sample_diagram = admin.diagrams.create!(
    title: 'Sample AI Text Processing Flow',
    data: sample_diagram_data.to_json
  )

  puts "Created sample diagram: #{sample_diagram.title}"
end

puts "Seed data creation completed!"
puts ""
puts "You can now sign in with:"
puts "  Admin: admin@aiflow.com / password"
puts "  User:  user@aiflow.com / password"
