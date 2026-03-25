import { Review } from '../models/models.js'

const ReviewController = {

  async index (req, res) {
    try {
      const reviews = await Review.findAll({
        where: { restaurantId: req.params.restaurantId }
      })
      res.json(reviews)
    } catch (err) {
      return res.status(500).json({ message: err.message })
    }
  },

  async create (req, res) {
    try {
      const newReview = Review.build(req.body)
      newReview.restaurantId = req.params.restaurantId
      newReview.customerId = req.user.id // usuario actualmente autenticado
      const review = await newReview.save()
      res.status(200).json(review)
    } catch (err) {
      res.status(500).json({ message: err.message })
    }
  },

  async update (req, res) {
    try {
      const review = await Review.findByPk(req.params.reviewId)
      if (!review) {
        return res.status(404).json({ message: 'Review not found' })
      }
      await review.update(req.body)
      res.json(review)
    } catch (err) {
      return res.status(500).json({ message: err.message })
    }
  },

  async destroy (req, res) {
    try {
      const review = await Review.findByPk(req.params.reviewId)
      if (!review) {
        return res.status(404).json({ message: 'Review not found' })
      }
      await review.destroy()
      res.status(200).send()
    } catch (err) {
      return res.status(500).json({ message: err.message })
    }
  }

}

export default ReviewController
