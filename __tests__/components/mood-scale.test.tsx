import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MoodScale } from '@/components/mood-tracker/MoodScale'
import type { MoodEntry } from '@/components/mood-tracker/MoodScale'

describe('MoodScale Component', () => {
  const mockOnMoodSubmit = jest.fn()

  beforeEach(() => {
    mockOnMoodSubmit.mockClear()
  })

  it('renders mood scale with 5 levels', () => {
    render(
      <MoodScale 
        onMoodSubmit={mockOnMoodSubmit}
        showPrivacy={true}
      />
    )

    // Check that all 5 mood buttons are rendered
    const moodButtons = screen.getAllByRole('button', { name: /1|2|3|4|5/ })
    expect(moodButtons).toHaveLength(5)
  })

  it('selects mood on click and shows form', async () => {
    render(
      <MoodScale 
        onMoodSubmit={mockOnMoodSubmit}
        showPrivacy={true}
      />
    )

    // Click on mood level 3
    const moodButton = screen.getByRole('button', { name: /3/ })
    fireEvent.click(moodButton)

    // Check that additional fields appear
    await waitFor(() => {
      expect(screen.getByText('Energy Level')).toBeInTheDocument()
      expect(screen.getByText('Anxiety Level')).toBeInTheDocument()
      expect(screen.getByText('Stress Level')).toBeInTheDocument()
    })
  })

  it('calls onMoodSubmit with correct data when form is submitted', async () => {
    render(
      <MoodScale 
        onMoodSubmit={mockOnMoodSubmit}
        showPrivacy={true}
      />
    )

    // Select mood level 4
    const moodButton = screen.getByRole('button', { name: /4/ })
    fireEvent.click(moodButton)

    // Fill out the form
    await waitFor(() => {
      const energySlider = screen.getByRole('slider', { name: /energy/i })
      const anxietySlider = screen.getByRole('slider', { name: /anxiety/i })
      const stressSlider = screen.getByRole('slider', { name: /stress/i })

      fireEvent.change(energySlider, { target: { value: '3' } })
      fireEvent.change(anxietySlider, { target: { value: '2' } })
      fireEvent.change(stressSlider, { target: { value: '1' } })
    })

    // Submit the form
    const submitButton = screen.getByRole('button', { name: /save entry/i })
    fireEvent.click(submitButton)

    // Verify the submit callback was called with correct data
    await waitFor(() => {
      expect(mockOnMoodSubmit).toHaveBeenCalledWith({
        moodScore: 4,
        energyLevel: 3,
        anxietyLevel: 2,
        stressLevel: 1,
        notes: '',
        moodDate: expect.any(Date),
        isEncrypted: true
      })
    })
  })

  it('shows crisis detection when mood score is low', () => {
    render(
      <MoodScale 
        onMoodSubmit={mockOnMoodSubmit}
        showPrivacy={true}
      />
    )

    // Select very low mood (should trigger crisis detection)
    const lowMoodButton = screen.getByRole('button', { name: /1/ })
    fireEvent.click(lowMoodButton)

    // Should show crisis-related messaging
    expect(screen.getByText(/crisis support/i)).toBeInTheDocument()
    expect(screen.getByText(/988/i)).toBeInTheDocument()
  })

  it('handles submission errors gracefully', async () => {
    const errorMock = jest.fn().mockRejectedValue(new Error('Submission failed'))
    
    render(
      <MoodScale 
        onMoodSubmit={errorMock}
        showPrivacy={true}
      />
    )

    // Select mood and submit
    const moodButton = screen.getByRole('button', { name: /3/ })
    fireEvent.click(moodButton)

    await waitFor(() => {
      const submitButton = screen.getByRole('button', { name: /save entry/i })
      fireEvent.click(submitButton)
    })

    // Should show error message
    await waitFor(() => {
      expect(screen.getByText(/failed to save/i)).toBeInTheDocument()
    })
  })

  it('validates required fields before submission', async () => {
    render(
      <MoodScale 
        onMoodSubmit={mockOnMoodSubmit}
        showPrivacy={true}
      />
    )

    // Select mood
    const moodButton = screen.getByRole('button', { name: /2/ })
    fireEvent.click(moodButton)

    // Try to submit without waiting for form fields
    const submitButton = screen.getByRole('button', { name: /save entry/i })
    fireEvent.click(submitButton)

    // Should show validation message or prevent submission
    expect(mockOnMoodSubmit).not.toHaveBeenCalled()
  })

  it('respects privacy settings', () => {
    render(
      <MoodScale 
        onMoodSubmit={mockOnMoodSubmit}
        showPrivacy={false}
      />
    )

    // Privacy indicator should not be shown
    expect(screen.queryByText(/privacy/i)).not.toBeInTheDocument()
    
    // Select mood and verify encryption flag is set
    const moodButton = screen.getByRole('button', { name: /3/ })
    fireEvent.click(moodButton)

    fireEvent.click(screen.getByRole('button', { name: /save entry/i }))
    
    expect(mockOnMoodSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        isEncrypted: false // Privacy disabled
      })
    )
  })
})