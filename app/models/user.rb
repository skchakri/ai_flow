class User < ApplicationRecord
  has_secure_password
  
  enum :role, { user: 0, admin: 1 }, default: :user
  
  validates :email, presence: true, uniqueness: true
  validates :name, presence: true
  
  has_one_attached :avatar
  has_many :diagrams, dependent: :destroy
end
