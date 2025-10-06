class CreateDiagrams < ActiveRecord::Migration[7.2]
  def change
    create_table :diagrams do |t|
      t.string :title
      t.text :data
      t.references :user, null: false, foreign_key: true

      t.timestamps
    end
  end
end
